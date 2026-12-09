import { STORE_CONFIG } from "../config/store.config";
import { CATEGORIES_META, EMPANADA_FLAVORS, FALLBACK_PRODUCTS } from "../data/menu.fallback";
import {
  applyPriceOverrides,
  parsePriceOverridesCsv,
  parseProductsCsv,
} from "../data/sheetParser";

const CACHE_KEY = `cambalache_menu_cache_${STORE_CONFIG.id}`;

function excludeChildrensMenu(products) {
  return products.filter((product) => product.category !== "Menú Infantil");
}

function readCache(ttlMinutes) {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const ageMs = Date.now() - (parsed.timestamp || 0);
    if (ageMs > ttlMinutes * 60 * 1000) return null;
    return parsed.products;
  } catch {
    return null;
  }
}

function writeCache(products) {
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ timestamp: Date.now(), products })
    );
  } catch {
    // Ignorar errores de cuota en storage
  }
}

async function applySheetPrices(products) {
  const pricesCsvUrl = STORE_CONFIG.googleSheets?.pricesCsvUrl?.trim();
  if (!pricesCsvUrl) return products;

  try {
    const sep = pricesCsvUrl.includes("?") ? "&" : "?";
    const bustUrl = `${pricesCsvUrl}${sep}t=${Date.now()}`;
    const response = await fetch(bustUrl, { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const overrides = parsePriceOverridesCsv(await response.text());
    return applyPriceOverrides(products, overrides);
  } catch (error) {
    console.warn(
      "No se pudo cargar la hoja de precios; se mantienen los precios del catálogo:",
      error
    );
    return products;
  }
}

export async function loadMenuData() {
  const csvUrl = STORE_CONFIG.googleSheets?.productsCsvUrl?.trim();
  const ttl = STORE_CONFIG.googleSheets?.cacheTtlMinutes ?? 10;

  if (!csvUrl) {
    const products = excludeChildrensMenu(await applySheetPrices(
      FALLBACK_PRODUCTS.filter((product) => product.available !== false)
    ));
    return {
      products,
      categories: CATEGORIES_META,
      empanadaFlavors: EMPANADA_FLAVORS,
      source: "fallback",
    };
  }

  const cached = readCache(ttl);
  if (cached && cached.length > 0) {
    const products = excludeChildrensMenu(await applySheetPrices(cached));
    return {
      products,
      categories: mergeCategories(products),
      empanadaFlavors: EMPANADA_FLAVORS,
      source: "cache",
    };
  }

  try {
    const response = await fetch(csvUrl);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const csvText = await response.text();
    const parsedProducts = parseProductsCsv(csvText);

    if (parsedProducts.length === 0) {
      throw new Error("El CSV no devolvió productos válidos");
    }

    writeCache(parsedProducts);
    const products = excludeChildrensMenu(await applySheetPrices(parsedProducts));
    return {
      products,
      categories: mergeCategories(products),
      empanadaFlavors: EMPANADA_FLAVORS,
      source: "sheets",
    };
  } catch (err) {
    console.warn("No se pudo cargar Google Sheets, usando catálogo local:", err);
    return {
      products: excludeChildrensMenu(
        FALLBACK_PRODUCTS.filter((p) => p.available !== false)
      ),
      categories: CATEGORIES_META,
      empanadaFlavors: EMPANADA_FLAVORS,
      source: "fallback-error",
    };
  }
}

function mergeCategories(products) {
  const map = new Map(CATEGORIES_META.map((c) => [c.id, c]));
  for (const p of products) {
    if (!map.has(p.category)) {
      map.set(p.category, { id: p.category, label: p.category, subtitle: "" });
    }
  }
  return Array.from(map.values());
}