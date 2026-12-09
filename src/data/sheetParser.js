// Parser liviano de CSV sin dependencias externas para filas de Google Sheets

function splitCsvLine(line) {
  const result = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    const next = line[i + 1];

    if (ch === '"' && inQuotes && next === '"') {
      current += '"';
      i++;
    } else if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function parseBoolean(val, defaultValue = true) {
  if (val === undefined || val === null || String(val).trim() === "") {
    return defaultValue;
  }
  const normalized = String(val).trim().toLowerCase();
  if (["false", "0", "no", "n"].includes(normalized)) return false;
  if (["true", "1", "si", "sí", "s"].includes(normalized)) return true;
  return defaultValue;
}

function parseNumberOrNull(val) {
  if (val === undefined || val === null) return null;
  const cleaned = String(val).replace(/[^0-9.-]/g, "").trim();
  if (!cleaned) return null;
  const num = Number(cleaned);
  return Number.isNaN(num) ? null : num;
}

// Formato esperado en columna `opciones_json` (opcional) de la hoja:
// Ejemplo: [{"id":"tamano","title":"Tamaño","type":"radio","required":true,"options":[{"id":"g","label":"Grande","priceDelta":0}]}]
function parseOptionGroups(rawJson) {
  if (!rawJson || !String(rawJson).trim()) return [];
  try {
    const parsed = JSON.parse(rawJson);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function parseProductsCsv(csvText) {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 2) return [];

  const headers = splitCsvLine(lines[0]).map((h) => h.toLowerCase());
  const idx = (name) => headers.indexOf(name);

  const products = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = splitCsvLine(lines[i]);
    const id = cols[idx("id")] || `sheet-item-${i}`;
    const category = cols[idx("categoria")] || "General";
    const name = cols[idx("nombre")] || "";
    if (!name) continue;

    const available = parseBoolean(cols[idx("disponible")], true);
    if (!available) continue;

    const description = cols[idx("descripcion")] || "";
    const rawPrice = idx("precio_base") >= 0 ? cols[idx("precio_base")] : "";
    const isConsult =
      String(rawPrice).trim().toLowerCase() === "consultar" ||
      String(rawPrice).trim().toLowerCase() === "a consultar";

    const basePrice = isConsult ? null : parseNumberOrNull(rawPrice);
    const flowType = (cols[idx("tipo_flujo")] || "simple").trim();
    const allowNote = parseBoolean(cols[idx("permite_nota")], false);
    const optionGroups = idx("opciones_json") >= 0 ? parseOptionGroups(cols[idx("opciones_json")]) : [];

    products.push({
      id,
      category,
      name,
      description,
      imageUrl: cols[idx("imagen_url")] || "",
      basePrice,
      consultPrice: isConsult || basePrice === null,
      flowType,
      allowNote,
      available: true,
      optionGroups,
    });
  }

  return products;
}

export function parsePriceOverridesCsv(csvText) {
  const lines = csvText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    throw new Error("La hoja de precios no contiene filas de datos");
  }

  const headers = splitCsvLine(lines[0]).map((header) =>
    header.toLowerCase().replace(/^\uFEFF/, "")
  );
  const productIdIndex = headers.indexOf("producto_id");
  const optionIdIndex = headers.indexOf("opcion_id");
  const priceIndex = headers.indexOf("precio");
  const productNameIndex = headers.indexOf("producto_nombre");
  const categoryIndex = headers.indexOf("categoria");

  if (productIdIndex < 0 || optionIdIndex < 0 || priceIndex < 0) {
    throw new Error("La hoja de precios requiere producto_id, opcion_id y precio");
  }

  const overrides = [];
  const seen = new Set();

  for (let i = 1; i < lines.length; i++) {
    const columns = splitCsvLine(lines[i]);
    const productId = columns[productIdIndex] || "";
    const optionId = columns[optionIdIndex] || "";
    const rawPrice = columns[priceIndex] || "";
    const productName =
      productNameIndex >= 0 ? columns[productNameIndex] || "" : "";
    const category = categoryIndex >= 0 ? columns[categoryIndex] || "" : "";

    if (!rawPrice) continue;
    if (!productId) {
      throw new Error(`Falta producto_id en la fila ${i + 1} de precios`);
    }

    const normalizedPrice = rawPrice.replace(/[$\s.]/g, "");
    if (!/^\d+$/.test(normalizedPrice)) {
      throw new Error(`Precio inválido en la fila ${i + 1} de precios: ${rawPrice}`);
    }

    const price = Number(normalizedPrice);
    if (!Number.isSafeInteger(price)) {
      throw new Error(`Precio fuera de rango en la fila ${i + 1} de precios`);
    }

    const key = `${productId}:${optionId}`;
    if (seen.has(key)) {
      throw new Error(`Precio duplicado para ${productId} (${optionId || "base"})`);
    }

    seen.add(key);
    overrides.push({ productId, optionId, price, productName, category });
  }

  return overrides;
}

const SHEET_CATEGORY_GROUPS = {
  "pizzas rellenas y faina": ["Pizzas Rellenas", "Fainá"],
  "para el cafe e infusiones": ["Para el Café", "Infusiones", "Sin TACC"],
  "desayunos meriendas y tortas": [
    "Desayunos & Meriendas",
    "Tortas & Postres",
    "Team Salado",
  ],
  "minutas y guarniciones": ["Minutas", "Guarniciones"],
  "sandwiches burgers e infantil": [
    "Entre Panes",
    "Hamburguesas",
    "Menú Infantil",
  ],
  "pastas salsas y bebidas": ["Pastas", "Bebidas"],
  postres: ["Tortas & Postres"],
};

const SHEET_PRODUCT_ID_ALIASES = {
  "emp-unidad": "emp-suelta",
  "bg-jyq": "bg-jamon-queso",
  "inf-milanesa-fritas": "mi-milanesa",
  "inf-nuggets-fritas": "mi-nuggets",
  "inf-noquis": "mi-noquis",
  "inf-tallarines": "mi-tallarines",
  "inf-pizza-muzza": "mi-pizza",
  "pc-croisant-ddl": "pc-croissant-ddl",
  "ts-tostado-pan-chipa": "ts-tostado-chipa",
  "ts-croisant-crudo-rucula": "ts-croissant-crudo-rucula",
};

const SHEET_SAUCE_OPTION_ALIASES = {
  "sl-tuco": "salsa-tuco",
  "sl-salsa-blanca": "salsa-blanca",
  "sl-mixta": "salsa-mixta",
  "sl-crema": "salsa-crema",
  "sl-rossini": "salsa-rossini",
  "sl-bolognesa": "salsa-bolognesa",
  "sl-pesto": "salsa-pesto",
  "sl-cuatro-quesos": "salsa-cuatro-quesos",
  "sl-parisiene": "salsa-parisiene",
  "sl-gran-caruso": "salsa-gran-caruso",
  "sl-tricolor": "salsa-tricolor",
  "sl-carbonara": "salsa-carbonara",
  "sl-champignones-crema": "salsa-champignones",
  "sl-estofado-carne": "salsa-estofado",
};

function normalizeSheetText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\(\s*c\s*\/\s*u\s*\)/g, " ")
    .replace(/\bc\s*\/\s*/g, "con ")
    .replace(/\bcroisant\b/g, "croissant")
    .replace(/\bligth\b/g, "light")
    .replace(/\bempanada unidad\b/g, "empanada por unidad")
    .replace(/\bte saquito\b/g, "te en saquito")
    .replace(/\bchurrasquito bife\b/g, "churrasquito de bife")
    .replace(/&/g, " y ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function normalizeSheetProductName(value) {
  return normalizeSheetText(value)
    .replace(/^menu infantil /, "")
    .replace(/^(sandwich|torta|postre) /, "")
    .replace(/^croissant con ddl$/, "croissant con dulce de leche");
}

function resolveSheetProduct(products, override) {
  const productsById = new Map(products.map((product) => [product.id, product]));
  const directMatch = productsById.get(override.productId);
  if (directMatch) return directMatch;

  const aliasMatch = productsById.get(
    SHEET_PRODUCT_ID_ALIASES[override.productId]
  );
  if (aliasMatch) return aliasMatch;

  const productName = normalizeSheetProductName(override.productName);
  if (!productName) return null;

  const allowedCategories =
    SHEET_CATEGORY_GROUPS[normalizeSheetText(override.category)];
  const matches = products.filter(
    (product) =>
      normalizeSheetProductName(product.name) === productName &&
      (!allowedCategories || allowedCategories.includes(product.category))
  );

  if (matches.length > 1) {
    throw new Error(
      `Producto ambiguo en la hoja de precios: ${override.productName}`
    );
  }
  return matches[0] || null;
}

export function applyPriceOverrides(products, overrides) {
  const overridesByProduct = new Map();

  for (const override of overrides) {
    const sauceOptionId = SHEET_SAUCE_OPTION_ALIASES[override.productId];
    if (sauceOptionId) {
      const pastaProducts = products.filter((product) =>
        (product.optionGroups || []).some((group) =>
          (group.options || []).some((option) => option.id === sauceOptionId)
        )
      );
      if (pastaProducts.length === 0) {
        throw new Error(`No se encontró la opción de salsa: ${sauceOptionId}`);
      }
      for (const pastaProduct of pastaProducts) {
        const rows = overridesByProduct.get(pastaProduct.id) || [];
        rows.push({ ...override, productId: pastaProduct.id, optionId: sauceOptionId });
        overridesByProduct.set(pastaProduct.id, rows);
      }
      continue;
    }

    const product = resolveSheetProduct(products, override);
    if (!product) {
      throw new Error(`Producto inexistente en la hoja de precios: ${override.productId}`);
    }

    const optionId =
      product.category === "Cafetería"
        ? {
            "cup-tazon": "size-tazon",
            "cup-mediano": "size-mediano",
            "cup-jarrito": "size-jarrito",
            "size-grande": "size-tazon",
            "size-mediana": "size-mediano",
          }[override.optionId] || override.optionId
        : override.optionId;

    if (override.optionId) {
      const optionExists = (product.optionGroups || []).some((group) =>
        (group.options || []).some((option) => option.id === optionId)
      );
      if (!optionExists) {
        throw new Error(
          `Opción inexistente para ${override.productId}: ${override.optionId}`
        );
      }
    } else if (
      (product.optionGroups || []).some((group) =>
        (group.options || []).some((option) => option.price != null)
      )
    ) {
      throw new Error(
        `Usá filas por opcion_id para actualizar los precios de ${override.productId}`
      );
    }

    const rows = overridesByProduct.get(product.id) || [];
    rows.push({ ...override, productId: product.id, optionId });
    overridesByProduct.set(product.id, rows);
  }

  return products.map((product) => {
    const productOverrides = overridesByProduct.get(product.id);
    if (!productOverrides) return product;

    const baseOverride = productOverrides.find((override) => !override.optionId);
    const optionOverrides = new Map(
      productOverrides
        .filter((override) => override.optionId)
        .map((override) => [override.optionId, override.price])
    );

    let basePrice = baseOverride ? baseOverride.price : product.basePrice;
    let optionGroups = (product.optionGroups || []).map((group) => ({
      ...group,
      options: (group.options || []).map((option) => {
        if (!optionOverrides.has(option.id)) return option;
        const price = optionOverrides.get(option.id);
        return option.price != null
          ? { ...option, price }
          : { ...option, priceDelta: price };
      }),
    }));

    const fixedPriceOptions = optionGroups.flatMap((group) => group.options || [])
      .filter((option) => option.price != null);

    if (fixedPriceOptions.length && product.pricePrefix) {
      const prices = fixedPriceOptions.map((option) => Number(option.price));
      basePrice =
        product.pricePrefix === "Hasta"
          ? Math.max(...prices)
          : Math.min(...prices);
      optionGroups = optionGroups.map((group) => ({
        ...group,
        options: (group.options || []).map((option) =>
          option.price != null
            ? { ...option, priceDelta: Number(option.price) - basePrice }
            : option
        ),
      }));
    }

    return {
      ...product,
      basePrice,
      consultPrice: baseOverride ? false : product.consultPrice,
      optionGroups,
    };
  });
}