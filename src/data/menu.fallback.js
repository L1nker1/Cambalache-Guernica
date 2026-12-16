// ============================================================================
// CATÁLOGO LOCAL DE RESPALDO - CAMBALACHE RESTÓ & CAFÉ (GUERNICA)
// Estructura normalizada compartida con el parser de Google Sheets
// ============================================================================

export const EMPANADA_FLAVORS = [
  { id: "jamon-queso",           name: "Jamón y queso",                  fried: true,  description: "Muzzarella y jamón cocido",                                                                       image: "/assets/empanadas/JamonyQueso.jpeg" },
  { id: "cebolla-queso",         name: "Cebolla y queso",                              description: "Muzzarella, salsa blanca, cebolla, sal y orégano",                                                image: "/assets/empanadas/QuesoyCebolla.jpeg" },
  { id: "humita",                name: "Humita",                                       description: "Choclo en grano y cremoso con salsa blanca",                                                      image: "/assets/empanadas/Humita.jpeg" },
  { id: "verdura",               name: "Verdura",                                      description: "Acelga, salsa de cebolla, morrón y salsa blanca",                                                 image: "/assets/empanadas/Verdura.jpeg" },
  { id: "roquefort",             name: "Roquefort",                                    description: "Roquefort y muzzarella",                                                                           image: "/assets/empanadas/Roquefort.jpeg" },
  { id: "palmitos",              name: "Palmitos",                                     description: "Palmitos, muzzarella y salsa golf",                                                                image: "/assets/empanadas/Palmitos.png" },
  { id: "calabresa",             name: "Calabresa",                                    description: "Muzzarella y longaniza",                                                                           image: "/assets/empanadas/Calabresa.jpeg" },
  { id: "caprese",               name: "Caprese",                                      description: "Muzzarella, tomate y albahaca",                                                                    image: "/assets/empanadas/Capresse.jpeg" },
  { id: "atun",                  name: "Atún",                                         description: "Muzzarella y atún",                                                                                image: "/assets/empanadas/Atun.jpeg" },
  { id: "vienesa",               name: "Vienesa",                                      description: "Muzzarella, salchichas y mostaza",                                                                 image: "/assets/empanadas/vienesa.jpeg" },
  { id: "anana",                 name: "Ananá",                                        description: "Muzzarella, jamón, ananá y azúcar",                                                                image: "/assets/empanadas/Anana.jpeg" },
  { id: "criolla",               name: "Criolla",                                      description: "Muzzarella, panceta y cebolla",                                                                    image: "/assets/empanadas/Criolla.jpeg" },
  { id: "carne-picada",          name: "Carne picada",           fried: true,          description: "Roast beef picado, cebolla, huevo duro y condimentos",                                            image: "/assets/empanadas/CarneComun.jpeg" },
  { id: "carne-cuchillo",        name: "Carne cortada a cuchillo", fried: true,        description: "Roast beef cortado a cuchillo, cebolla, verdeo, morrón, huevo duro, aceituna y condimentos",     image: "/assets/empanadas/CarneCuchillo.jpeg" },
  { id: "carne-cuchillo-picante",name: "Carne cuchillo picante", fried: true,          description: "Roast beef cortado a cuchillo, ajíes picantes, cebolla, verdeo, morrón, huevo duro y aceituna", image: "/assets/empanadas/CarneCuchilloFrita.jpeg" },
  { id: "carne-picante",         name: "Carne picante",          fried: true,          description: "Roast beef picado, cebolla, huevo duro, ajíes picantes y condimentos",                            image: "/assets/empanadas/CarnePicante.jpeg" },
  { id: "pollo",                 name: "Pollo",                  fried: true,          description: "Pollo cocido al laurel, salsa de cebolla y condimentos",                                          image: "/assets/empanadas/Pollo.jpeg" },
  { id: "bondiola-cerveza",      name: "Bondiola a la cerveza",  fried: true,          description: "Bondiola, cerveza, cebolla, morrón, zanahoria y condimentos",                                     image: "/assets/empanadas/bondiolaCerveza.jpeg" },
];

const GARNISH_INCLUDED_OPTIONS = [
  { id: "guarn-papas", label: "Papas fritas", priceDelta: 0 },
  { id: "guarn-pure", label: "Puré de papa", priceDelta: 0 },
  { id: "guarn-ensalada", label: "Ensalada mixta", priceDelta: 0 },
];

const TIPO_MILA_GROUP = {
  id: "tipo-mila",
  title: "Tipo de milanesa",
  type: "radio",
  required: true,
  options: [
    { id: "tipo-ternera", label: "Ternera", priceDelta: 0 },
    { id: "tipo-pollo", label: "Pollo", priceDelta: 0 },
  ],
};

const BURGER_EXTRAS = [
  { id: "burger-medallon", label: "Medallón extra", priceDelta: 2500, maxQty: 5 },
];

const PASTA_SAUCE_OPTIONS = [
  { id: "salsa-tuco", label: "Tuco", priceDelta: 0 },
  { id: "salsa-blanca", label: "Salsa blanca", priceDelta: 0 },
  { id: "salsa-mixta", label: "Mixta (tuco y salsa blanca)", priceDelta: 0 },
  { id: "salsa-crema", label: "Crema", priceDelta: 3000 },
  { id: "salsa-rossini", label: "Rossini (crema y tuco)", priceDelta: 4000 },
  { id: "salsa-bolognesa", label: "Bolognesa", priceDelta: 4000 },
  { id: "salsa-pesto", label: "Pesto", priceDelta: 3000 },
  { id: "salsa-cuatro-quesos", label: "Cuatro quesos", priceDelta: 5000 },
  { id: "salsa-parisiene", label: "Parisiene", priceDelta: 5000 },
  { id: "salsa-gran-caruso", label: "Gran Caruso", priceDelta: 5000 },
  { id: "salsa-tricolor", label: "Tricolor", priceDelta: 4000 },
  { id: "salsa-carbonara", label: "Carbonara", priceDelta: 5000 },
  { id: "salsa-champignones", label: "Champignones a la crema", priceDelta: 5000 },
  { id: "salsa-estofado", label: "Estofado de carne", priceDelta: 5000 },
];

function makePizza(id, name, description, grandePrice, medianaPrice, individualPrice, imageUrl = "") {
  return {
    id,
    category: "Pizzas",
    name,
    description,
    imageUrl,
    pricePrefix: "Hasta",
    basePrice: grandePrice,
    consultPrice: false,
    flowType: "pizza",
    allowNote: true,
    available: true,
    optionGroups: [
      {
        id: "tamano",
        title: "Elegí el tamaño",
        type: "radio",
        required: true,
        options: [
          { id: "size-grande", label: "Grande (8 porciones)", price: grandePrice, priceDelta: 0 },
          { id: "size-mediana", label: "Mediana", price: medianaPrice, priceDelta: medianaPrice - grandePrice },
          { id: "size-individual", label: "Individual", price: individualPrice, priceDelta: individualPrice - grandePrice },
        ],
      },
      {
        id: "base",
        title: "Estilo de masa",
        type: "radio",
        required: true,
        options: [
          { id: "base-molde", label: "Al molde", priceDelta: 0 },
          { id: "base-piedra", label: "A la piedra", priceDelta: 0 },
        ],
      },
    ],
  };
}

function makeBurger(id, name, description, price) {
  return {
    id,
    category: "Hamburguesas",
    name,
    description,
    basePrice: price,
    consultPrice: false,
    flowType: "variants",
    allowNote: true,
    available: true,
    optionGroups: [
      {
        id: "adicionales-burger",
        title: "Adicionales y guarnición",
        type: "counter",
        required: false,
        options: BURGER_EXTRAS,
      },
    ],
  };
}

function makeMinuta(id, category, name, description, price, withGarnish = true, extraGroups = []) {
  const groups = [...extraGroups];
  if (withGarnish) {
    groups.push({
      id: "guarnicion",
      title: "Guarnición incluida",
      type: "radio",
      required: true,
      options: GARNISH_INCLUDED_OPTIONS,
    });
  }

  return {
    id,
    category,
    name,
    description,
    basePrice: price,
    consultPrice: false,
    flowType: groups.length > 0 ? "variants" : "simple",
    allowNote: true,
    available: true,
    optionGroups: groups,
  };
}

function makePasta(id, name, description, price) {
  return {
    id,
    category: "Pastas",
    name,
    description,
    basePrice: price,
    consultPrice: false,
    flowType: "variants",
    allowNote: true,
    available: true,
    optionGroups: [
      {
        id: "salsa",
        title: "Elegí tu salsa",
        type: "radio",
        required: true,
        options: PASTA_SAUCE_OPTIONS,
      },
    ],
  };
}

function makeCoffee(id, name, description, prices) {
  const sizes = [
    { id: "size-tazon", label: "Tazón", price: prices.tazon },
    { id: "size-mediano", label: "Mediano", price: prices.mediano },
    { id: "size-jarrito", label: "Jarrito", price: prices.jarrito },
  ].filter((size) => size.price !== undefined);
  const basePrice = Math.min(...sizes.map((size) => size.price));

  return {
    id,
    category: "Cafetería",
    name,
    description,
    basePrice,
    pricePrefix: "Desde",
    consultPrice: false,
    flowType: "variants",
    allowNote: true,
    available: true,
    optionGroups: [
      {
        id: "tamano-cafe",
        title: "Tamaño",
        type: "radio",
        required: true,
        options: sizes.map((size) => ({
          ...size,
          priceDelta: size.price - basePrice,
        })),
      },
    ],
  };
}

function makeSimple(
  id,
  category,
  name,
  description,
  price,
  consultPrice = false,
  allowNote = false,
  imageUrl = ""
) {
  return {
    id,
    category,
    name,
    description,
    imageUrl,
    basePrice: consultPrice ? null : price,
    consultPrice,
    flowType: "simple",
    allowNote,
    available: true,
    optionGroups: [],
  };
}

export const CATEGORIES_META = [
  { id: "Promociones", label: "Promociones", subtitle: "Combos especiales para toda la mesa" },
  { id: "Pizzas", label: "Pizzas", subtitle: "Todas incluyen aceitunas y orégano. Grande, mediana o individual." },
  { id: "Pizzas Rellenas", label: "Pizzas Rellenas", subtitle: "Calzone y variedades rellenas" },
  { id: "Fainá", label: "Fainá", subtitle: "Porciones y variedades" },
  { id: "Empanadas", label: "Empanadas", subtitle: "Sueltas, dobles (2 gustos) o docena" },
  { id: "Minutas", label: "Minutas", subtitle: "Milanesas, supremas y platos al plato" },
  { id: "Entre Panes", label: "Entre Panes", subtitle: "Sándwiches calientes y especiales" },
  { id: "Hamburguesas", label: "Hamburguesas", subtitle: "Todas incluyen un medallón" },
  { id: "Guarniciones", label: "Guarniciones", subtitle: "Porciones para acompañar" },
  { id: "Pastas", label: "Pastas", subtitle: "Elegí tu salsa al agregar" },
  { id: "Bebidas", label: "Bebidas", subtitle: "Gaseosas, aguas y jugos" },
  { id: "Cafetería", label: "Cafetería", subtitle: "Jarrito, mediano o tazón" },
  { id: "Infusiones", label: "Infusiones", subtitle: "Tés y variedades" },
  { id: "Para el Café", label: "Para el Café", subtitle: "Algo rico para acompañar" },
  { id: "Desayunos & Meriendas", label: "Desayunos & Meriendas", subtitle: "Combos para empezar o merendar" },
  { id: "Team Salado", label: "Team Salado", subtitle: "Tostados y opciones saladas" },
  { id: "Tortas & Postres", label: "Tortas & Postres", subtitle: "Porciones dulces y clásicos" },
  { id: "Sin TACC", label: "Sin TACC", subtitle: "Opciones aptas celíacos" },
];

const PIZZA_PRODUCTS = [
  makePizza("pz-muzza", "Muzzarella", "Salsa, muzzarella, aceitunas y orégano.", 16000, 14000, 8000, "/assets/productos/pizzas/muzarela.jpeg"),
  makePizza("pz-fugazza", "Fugazza", "Cebolla, queso rallado, aceitunas y orégano.", 14000, 12000, 7000, "/assets/productos/pizzas/fugazza.jpeg"),
  makePizza("pz-anchoas", "Anchoas", "Salsa, anchoas, aceitunas y orégano.", 16000, 14000, 8000, "/assets/productos/pizzas/anchoas.jpeg"),
  makePizza("pz-jyq", "Jamón", "Salsa, muzzarella, jamón, aceitunas y orégano.", 21000, 18000, 11000, "/assets/productos/pizzas/jamon.jpeg"),
  makePizza("pz-americana", "Americana", "Cebolla, muzzarella, aceitunas y orégano.", 19000, 17000, 10000, "/assets/productos/pizzas/americana.jpeg"),
  makePizza("pz-calabresa", "Calabresa", "Salsa, muzzarella y longaniza, aceitunas y orégano.", 21000, 18000, 11000, "/assets/productos/pizzas/calabresa.jpeg"),
  makePizza("pz-cancha", "Cancha", "Salsa, ajo, morrones, pimienta, ají molido y locoto.", 16000, 14000, 8000, "/assets/productos/pizzas/cancha.jpeg"),
  makePizza("pz-morrones", "Morrones", "Salsa, muzzarella y morrón, aceitunas y orégano.", 21000, 18000, 11000, "/assets/productos/pizzas/morrones.jpeg"),
  makePizza("pz-anchoas-muzza", "Anchoas con Muzzarella", "Salsa, muzzarella y anchoas.", 22000, 20000, 11000, "/assets/productos/pizzas/anchoas con muzzarella.jpeg"),
  makePizza("pz-calabresa-completa", "Calabresa Completa", "Muzzarella, longaniza, huevo duro y morrón.", 25000, 23000, 13000, "/assets/productos/pizzas/calabresa completa.jpeg"),
  makePizza("pz-verdura", "Verdura", "Muzzarella, acelga, salsa blanca, huevo duro y morrón.", 25000, 23000, 13000, "/assets/productos/pizzas/verdura.png"),
  makePizza("pz-anana", "Ananá", "Muzzarella, jamón, ananá, caramelo líquido y cerezas.", 25000, 23000, 13000, "/assets/productos/pizzas/anana.jpeg"),
  makePizza("pz-napolitana", "Napolitana", "Salsa, muzzarella, tomate, provenzal y queso rallado.", 24000, 22000, 12000, "/assets/productos/pizzas/napolitana.jpeg"),
  makePizza("pz-napolitana-jamon", "Napolitana con Jamón", "Salsa, muzzarella, jamón, tomate, provenzal y queso rallado.", 25000, 23000, 13000, "/assets/productos/pizzas/napolitana con jamon.jpeg"),
  makePizza("pz-siciliana", "Siciliana", "Salsa, muzzarella, tomate, longaniza y morrón.", 26000, 24000, 13000, "/assets/productos/pizzas/sicilliana.jpeg"),
  makePizza("pz-primavera", "Primavera", "Salsa, muzzarella, jamón, tomate, huevo duro y morrón.", 26000, 24000, 13000, "/assets/productos/pizzas/primavera.png"),
  makePizza("pz-jamon-morron", "Jamón y Morrón", "Salsa, muzzarella, jamón y morrón.", 24000, 22000, 12000, "/assets/productos/pizzas/jamon y morrones.jpeg"),
  makePizza("pz-huevo", "Huevo", "Salsa, muzzarella y huevo duro.", 21000, 18000, 11000, "/assets/productos/pizzas/muzzarela y huevo.png"),
  makePizza("pz-jamon-palmitos", "Jamón y Palmitos", "Salsa, muzzarella, jamón, palmitos y salsa golf.", 28000, 25000, 14000, "/assets/productos/pizzas/jamon y palmitos.png"),
  makePizza("pz-palmitos", "Palmitos", "Salsa, muzzarella, palmitos y salsa golf.", 26000, 23000, 13000, "/assets/productos/pizzas/palmitos.png"),
  makePizza("pz-especial-cambalache", "Especial Cambalache", "Muzzarella, jamón, palmitos, longaniza, huevo duro y morrón.", 32000, 30000, 17000, "/assets/productos/pizzas/especial cambalache.png"),
  makePizza("pz-pollo", "Pollo", "Salsa, muzzarella, salsa portuguesa, pollo, morrón y queso rallado.", 28000, 25000, 14000, "/assets/productos/pizzas/pollo.jpeg"),
  makePizza("pz-roquefort", "Roquefort", "Salsa, muzzarella, roquefort y morrón.", 25000, 23000, 13000, "/assets/productos/pizzas/roquefort.png"),
  makePizza("pz-roquefort-jamon", "Roquefort con Jamón", "Salsa, muzzarella, roquefort, morrón y jamón.", 27000, 25000, 14000, "/assets/productos/pizzas/roquefort con jamon.png"),
  makePizza("pz-provolone", "Provolone", "Salsa, muzzarella y queso provolone.", 22000, 19000, 11000, "/assets/productos/pizzas/provolone.png"),
  makePizza("pz-provoleta", "Provoleta", "Muzzarella y queso provoleta.", 22000, 19000, 11000, "/assets/productos/pizzas/provoleta.png"),
  makePizza("pz-4q", "Cuatro Quesos", "Muzzarella, roquefort, provolone y sardo.", 26000, 24000, 13000, "/assets/productos/pizzas/cuatro quesos.jpeg"),
  makePizza("pz-rucula", "Rúcula", "Muzzarella, jamón crudo, rúcula y parmesano.", 26000, 24000, 13000, "/assets/productos/pizzas/rucula.jpg"),
  makePizza("pz-vienesa", "Vienesa", "Salsa, muzzarella, salchicha, huevo y savora.", 26000, 24000, 13000, "/assets/productos/pizzas/vienesa.png"),
  makePizza("pz-atun", "Atún", "Salsa, muzzarella, atún y huevo.", 26000, 24000, 13000, "/assets/productos/pizzas/atun.jpeg"),
  makePizza("pz-romana", "Romana", "Salsa, muzzarella, jamón, morrón y anchoas.", 26000, 24000, 13000, "/assets/productos/pizzas/romana.jpeg"),
  makePizza("pz-panceta-provolone", "Panceta y Provolone", "Salsa, muzzarella, panceta y provolone.", 26000, 24000, 13000, "/assets/productos/pizzas/panceta y provolone.jpeg"),
  makePizza("pz-morron-huevo", "Morrón y Huevo", "Salsa, muzzarella, morrón y huevo.", 24000, 22000, 12000, "/assets/productos/pizzas/morron y huevo.jpeg"),
  makePizza("pz-fugazza-napolitana", "Fugazza a la Napolitana", "Muzzarella, tomate, queso rallado y provenzal.", 25000, 23000, 13000, "/assets/productos/pizzas/fugazza napolitana.png"),
  makePizza("pz-espanola", "Española", "Salsa, muzzarella, chorizo colorado y morrón.", 26000, 24000, 13000, "/assets/productos/pizzas/española.jpeg"),
  makePizza("pz-criolla", "Criolla", "Cebolla, muzzarella, panceta, tomate, huevo y morrón.", 28000, 25000, 14000, "/assets/productos/pizzas/criolla.jpeg"),
  makePizza("pz-champignones", "Champignones", "Salsa, muzzarella, champignones, crema y jamón.", 30000, 28000, 15000, "/assets/promos/champignones.jpeg"),
  makePizza("pz-capresse", "Capresse", "Salsa, muzzarella, tomate y albahaca.", 24000, 22000, 12000),
  makePizza("pz-panceta-huevo", "Panceta y Huevo Frito", "Salsa, muzzarella, huevo frito y panceta.", 26000, 24000, 13000),
  makePizza("pz-huevo-frito", "Huevo Frito", "Salsa, muzzarella y huevo frito.", 24000, 22000, 12000),
];

// Genera un grupo de base por cada pizza; pizzaNames es un array con el nombre de cada pizza.
// Si un nombre se repite, le agrega sufijo (ej. ["Muzzarella", "Muzzarella"] → "Muzzarella 1", "Muzzarella 2").
function makePizzaBaseGroups(pizzaNames) {
  const counts = {};
  for (const n of pizzaNames) counts[n] = (counts[n] || 0) + 1;
  const seen = {};
  const labels = pizzaNames.map((n) => {
    if (counts[n] === 1) return n;
    seen[n] = (seen[n] || 0) + 1;
    return `${n} ${seen[n]}`;
  });
  return labels.map((label, i) => ({
    id: `base-${i + 1}`,
    title: pizzaNames.length > 1 ? label : "Estilo de masa",
    type: "radio",
    required: true,
    options: [
      { id: "base-molde", label: "Al molde", priceDelta: 0 },
      { id: "base-piedra", label: "A la piedra", priceDelta: 0 },
    ],
  }));
}

// Mantener PIZZA_BASE_GROUP para PizzaModal y PizzaHalfModal (pizzas individuales)
const PIZZA_BASE_GROUP = {
  id: "base",
  title: "Estilo de masa",
  type: "radio",
  required: true,
  options: [
    { id: "base-molde", label: "Al molde", priceDelta: 0 },
    { id: "base-piedra", label: "A la piedra", priceDelta: 0 },
  ],
};

// Promo sin pizzas (ej. solo empanadas o fainá)
function makePromo(id, name, description, price) {
  return makeSimple(id, "Promociones", name, description, price, false, false);
}

function getPromoImageUrl(id) {
  const promoNumber = Number(id.split("-")[1]);
  return `/assets/promos/promo${promoNumber}.jpeg`;
}

// Promo con pizzas (sin empanadas a elegir): abre ProductModal con selector de base por pizza
function makePromoPizza(id, name, description, price, pizzaNames = []) {
  return {
    id,
    category: "Promociones",
    name,
    description,
    imageUrl: getPromoImageUrl(id),
    basePrice: price,
    consultPrice: false,
    flowType: "variants",
    allowNote: false,
    available: true,
    optionGroups: makePizzaBaseGroups(pizzaNames),
  };
}

// Promo con empanadas a elegir; pizzaNames incluye los nombres de las pizzas de la promo
function makePromoEmp(id, name, description, price, cantEmpanadas, pizzaNames = []) {
  return {
    id,
    category: "Promociones",
    name,
    description,
    imageUrl: getPromoImageUrl(id),
    basePrice: price,
    consultPrice: false,
    flowType: "empanada_fixed",
    empanadaCount: cantEmpanadas,
    allowNote: true,
    available: true,
    optionGroups: pizzaNames.length > 0 ? makePizzaBaseGroups(pizzaNames) : [],
  };
}

const PROMO_PRODUCTS = [
  makePromoEmp("promo-01",  "Promo 1",  "2 Muzzarellas grandes + 6 Empanadas a elección",             53000, 6,  ["Muzzarella", "Muzzarella"]),
  makePromoPizza("promo-02", "Promo 2",  "2 Muzzarellas grandes + 4 Porciones de Fainá",              32000, ["Muzzarella", "Muzzarella"]),
  makePromoPizza("promo-03", "Promo 3",  "1 Jamón y Morrones + 1 Muzzarella + 4 Porciones de Fainá",  40000, ["Jamón y Morrones", "Muzzarella"]),
  makePromoPizza("promo-04", "Promo 4",  "1 Muzzarella + 1 Napolitana + 4 Porciones de Fainá",        40000, ["Muzzarella", "Napolitana"]),
  makePromoEmp("promo-05",  "Promo 5",  "6 Empanadas a elección + 1 Muzzarella + 2 Porciones de Fainá", 40000, 6, ["Muzzarella"]),
  makePromoEmp("promo-06",  "Promo 6",  "16 Empanadas a elección",                                    50000, 16),
  makePromoPizza("promo-07", "Promo 7",  "2 Muzzarellas grandes + 1 Fugazza",                          43000, ["Muzzarella", "Muzzarella", "Fugazza"]),
  makePromoPizza("promo-08", "Promo 8",  "1 Muzzarella + 1 Anchoa + 1 Fugazza",                        43000, ["Muzzarella", "Anchoa", "Fugazza"]),
  makePromoEmp("promo-09",  "Promo 9",  "1 Muzzarella mediana + 6 Empanadas a elección",              35000, 6,  ["Muzzarella"]),
  makePromoPizza("promo-10", "Promo 10", "1 Americana + 1 Napolitana + 4 Porciones de Fainá",          40000, ["Americana", "Napolitana"]),
  makePromoEmp("promo-11",  "Promo 11", "1 Muzzarella + 12 Empanadas a elección",                     52000, 12, ["Muzzarella"]),
  makePromoPizza("promo-12", "Promo 12", "3 Muzzarellas grandes",                                      45000, ["Muzzarella", "Muzzarella", "Muzzarella"]),
];

const SODA_OPTIONS = [
  { id: "coca-original", label: "Coca-Cola", priceDelta: 0 },
  { id: "coca-zero", label: "Coca-Cola Zero", priceDelta: 0 },
  { id: "coca-light", label: "Coca-Cola Light", priceDelta: 0 },
  { id: "fanta-naranja", label: "Fanta Naranja", priceDelta: 0 },
  { id: "sprite", label: "Sprite", priceDelta: 0 },
  { id: "schweppes", label: "Schweppes", priceDelta: 0 },
];

const AQUARIUS_OPTIONS = [
  { id: "aquarius-manzana", label: "Aquarius Manzana", priceDelta: 0 },
  { id: "aquarius-pera", label: "Aquarius Pera", priceDelta: 0 },
  { id: "aquarius-naranja", label: "Aquarius Naranja", priceDelta: 0 },
  { id: "aquarius-pomelo", label: "Aquarius Pomelo", priceDelta: 0 },
  { id: "aquarius-uva", label: "Aquarius Uva", priceDelta: 0 },
];

export const FALLBACK_PRODUCTS = [
  ...PROMO_PRODUCTS,
  ...PIZZA_PRODUCTS,

  // Pizza mitad y mitad
  {
    id: "pz-mitad-mitad",
    category: "Pizzas",
    name: "Pizza Mitad y Mitad",
    description: "Elegí 2 sabores distintos en una misma pizza. El precio es la suma de ambas mitades.",
    imageUrl: "/assets/promos/pizza-mitad-y-mitad.jpg",
    pricePrefix: "Desde",
    basePrice: 16000,
    consultPrice: false,
    flowType: "pizza_half",
    allowNote: true,
    available: true,
    optionGroups: [],
  },

  // Pizzas rellenas y fainá
  makeSimple("pr-calzone", "Pizzas Rellenas", "Calzone Napolitano", "Jamón, muzzarella, morrón, longaniza, provoleta, tomate y queso rallado.", 32000, false, true, "/assets/productos/pizzas/calzone napolitano.png"),
  makeSimple("pr-fugazzeta-jamon", "Pizzas Rellenas", "Fugazzeta con Jamón", "Muzzarella, jamón, cebolla y queso rallado.", 30000, false, true, "/assets/productos/pizzas/fugazzeta con jamon.png"),
  makeSimple("pr-fugazzeton", "Pizzas Rellenas", "Fugazzetón", "Muzzarella, jamón, tomate, cebolla y queso rallado.", 32000, false, true, "/assets/productos/pizzas/fugazzetón.png"),
  makeSimple("fai-clasica", "Fainá", "Fainá", "Porción de fainá clásica.", 1000, false, false, "/assets/faina/porcion faina.png"),
  makeSimple("fai-provenzal", "Fainá", "Fainá a la Provenzal", "Porción de fainá con provenzal.", 1000, false, false, "/assets/faina/porcion faina provensal.png"),
  makeSimple("fai-pizza", "Fainá", "Pizza de Fainá", "Pizza preparada con fainá.", 2500, false, false, "/assets/faina/porcion faina a la pizza.png"),

  // Empanadas
  {
    id: "emp-suelta",
    category: "Empanadas",
    name: "Empanada por Unidad",
    description: "Horneadas al momento. Elegí los gustos y cantidades que quieras.",
    imageUrl: "/assets/products/empanada-carne.jpeg",
    basePrice: 4000,
    consultPrice: false,
    flowType: "empanada_single",
    allowNote: true,
    available: true,
    optionGroups: [],
  },
  {
    id: "emp-doble",
    category: "Empanadas",
    name: "Empanada Doble",
    description: "Combiná dos gustos a elección en una porción doble.",
    imageUrl: "/assets/products/empanada-carne.jpeg",
    basePrice: 8000,
    consultPrice: false,
    flowType: "empanada_double",
    allowNote: true,
    available: true,
    optionGroups: [],
  },
  {
    id: "emp-docena",
    category: "Empanadas",
    name: "Docena de Empanadas",
    description: "Armá tu docena combinando 12 gustos a elección.",
    imageUrl: "/assets/products/empanada-carne.jpeg",
    basePrice: 40000,
    consultPrice: false,
    flowType: "empanada_dozen",
    allowNote: true,
    available: true,
    optionGroups: [],
  },

  // Minutas
  makeMinuta("mn-mila-ternera-pollo", "Minutas", "Milanesa", "Ternera o pollo.", 12000, false, [TIPO_MILA_GROUP]),
  makeMinuta("mn-mila-guarnicion", "Minutas", "Milanesa con Fritas o Ensalada", "Ternera o pollo, con guarnición.", 17000, true, [TIPO_MILA_GROUP]),
  makeMinuta("mn-mila-completa", "Minutas", "Milanesa Completa", "Con papas fritas y huevo frito.", 20000, false, [TIPO_MILA_GROUP]),
  makeMinuta("mn-mila-napo", "Minutas", "Milanesa a la Napolitana", "Salsa, muzzarella y jamón; con fritas, puré o ensalada.", 20000, true, [TIPO_MILA_GROUP]),
  makeMinuta("mn-mila-suiza", "Minutas", "Milanesa a la Suiza", "Muzzarella y fritas.", 22000, false, [TIPO_MILA_GROUP]),
  makeMinuta("mn-mila-pizzaiola", "Minutas", "Milanesa Pizzaiola", "Salsa, muzzarella y anchoas; con fritas, puré o ensalada.", 22000, true, [TIPO_MILA_GROUP]),
  makeMinuta("mn-mila-cheddar", "Minutas", "Milanesa con Cheddar y Bacón", "Con fritas, puré o ensalada.", 22000, true, [TIPO_MILA_GROUP]),
  makeMinuta("mn-mila-roquefort", "Minutas", "Milanesa al Roquefort", "Muzzarella y roquefort; con fritas, puré o ensalada.", 22000, true, [TIPO_MILA_GROUP]),
  makeMinuta("mn-milargenta", "Minutas", "Milargenta", "Milanesa con tallarines a la crema y huevo frito.", 24000, false, [TIPO_MILA_GROUP]),
  makeMinuta("mn-churrasquito", "Minutas", "Churrasquito de Bife de Chorizo", "Con papas fritas, puré o ensalada.", 20000),
  makeMinuta("mn-churrasquito-completo", "Minutas", "Churrasquito de Bife de Chorizo Completo", "Con papas fritas, puré, ensalada y huevo frito.", 22000),
  makeMinuta("mn-lomo-champignone", "Minutas", "Lomo al Champignone", "Crema y champignones con papas noisette.", 24000, false),
  makeMinuta("mn-lomo-mostaza", "Minutas", "Lomo a la Mostaza", "Crema y mostaza con papas noisette.", 24000, false),
  makeMinuta("mn-lomo-roquefort", "Minutas", "Lomo al Roquefort", "Crema y roquefort con papas noisette.", 24000, false),

  // Entre panes y hamburguesas
  makeMinuta("ep-mila-sola", "Entre Panes", "Sándwich de Milanesa", "Sándwich de milanesa. Con guarnición de papas fritas.", 17000, false, [TIPO_MILA_GROUP]),
  makeMinuta("ep-mila-jamon-queso", "Entre Panes", "Sándwich de Milanesa con Jamón y Queso", "Sándwich de milanesa con jamón y queso. Con guarnición de papas fritas.", 18000, false, [TIPO_MILA_GROUP]),
  makeMinuta("ep-mila-completa", "Entre Panes", "Sándwich de Milanesa Completa", "Sándwich de milanesa completa. Con guarnición de papas fritas.", 20000, false, [TIPO_MILA_GROUP]),
  makeMinuta("ep-churrasquito", "Entre Panes", "Sándwich de Churrasquito de Bife de Chorizo", "Sándwich de churrasquito de bife de chorizo. Con guarnición de papas fritas.", 22000, false),
  makeMinuta("ep-churrasquito-jamon-queso", "Entre Panes", "Sándwich de Churrasquito con Jamón y Queso", "Sándwich de churrasquito con jamón y queso. Con guarnición de papas fritas.", 23000, false),
  makeMinuta("ep-churrasquito-completo", "Entre Panes", "Sándwich de Churrasquito Completo", "Sándwich de churrasquito completo. Con guarnición de papas fritas.", 24000, false),
  makeMinuta("ep-churrasquito-cheddar", "Entre Panes", "Sándwich de Churrasquito con Cheddar", "Sándwich de churrasquito con cheddar. Con guarnición de papas fritas.", 24000, false),
  makeBurger("bg-simple", "Hamburguesa Simple con Fritas", "Incluye un medallón. Podés agregar medallones extra.", 10000),
  makeBurger("bg-jamon-queso", "Hamburguesa con Jamón y Queso", "Incluye un medallón. Podés agregar medallones extra.", 12000),
  makeBurger("bg-cheddar-bacon", "Hamburguesa con Cheddar y Bacón", "Incluye un medallón. Podés agregar medallones extra.", 14000),
  makeBurger("bg-completa", "Hamburguesa Completa", "Jamón, queso, lechuga y tomate. Incluye un medallón.", 14000),
  makeBurger("bg-cheddar-huevo", "Hamburguesa con Cheddar y Huevo", "Incluye un medallón. Podés agregar medallones extra.", 14000),

  // Menú infantil
  makeSimple("mi-milanesa", "Menú Infantil", "Milanesa de Ternera o Pollo con Fritas", "Incluye bebida y una bocha de helado.", 14000),
  makeSimple("mi-nuggets", "Menú Infantil", "Nuggets de Pollo con Fritas", "Incluye bebida y una bocha de helado.", 14000),
  makeSimple("mi-noquis", "Menú Infantil", "Ñoquis con Tuco, Salsa Blanca o Manteca", "Incluye bebida y una bocha de helado.", 14000),
  makeSimple("mi-tallarines", "Menú Infantil", "Tallarines con Tuco, Salsa Blanca o Manteca", "Incluye bebida y una bocha de helado.", 14000),
  makeSimple("mi-pizza", "Menú Infantil", "Pizza Individual de Muzzarella", "Incluye bebida y una bocha de helado.", 14000),

  // Guarniciones
  makeSimple("gr-papas-clasicas", "Guarniciones", "Papas Fritas", "Porción de papas fritas.", 7000),
  makeSimple("gr-papas-provenzal", "Guarniciones", "Papas Fritas a la Provenzal", "Porción de papas fritas con provenzal.", 8000),
  makeSimple("gr-papas-cheddar", "Guarniciones", "Papas Fritas con Cheddar y Bacón", "Porción de papas fritas.", 10000),
  makeSimple("gr-papas-noisette", "Guarniciones", "Papas Noisette", "Porción de papas noisette.", 10000),
  makeSimple("gr-pure", "Guarniciones", "Puré de Papas o Zapallo", "Porción de puré.", 6000),
  makeSimple("gr-ensalada", "Guarniciones", "Ensalada a Elección", "Lechuga, tomate, cebolla, zanahoria, huevo, choclo, arvejas y rúcula.", 6000),
  makeSimple("gr-tortilla", "Guarniciones", "Tortilla de Papas", "Tortilla de papas.", 14000),
  makeSimple("gr-huevo", "Guarniciones", "Huevo Frito x2", "Dos huevos fritos.", 4000),

  // Pastas
  makePasta("ps-ravioles", "Ravioles", "Verdura y pollo o ricota.", 14000),
  makePasta("ps-sorrentinos", "Sorrentinos", "Jamón, queso y ricota.", 14000),
  makePasta("ps-canelones", "Canelones", "Acelga, ricota y carne picada.", 14000),
  makePasta("ps-lasagna", "Lasagna", "Jamón, queso, acelga, carne picada, ricota y salsa de tomate.", 15000),
  makePasta("ps-tallarines", "Tallarines", "Elegí la salsa que quieras.", 12000),
  makePasta("ps-noquis", "Ñoquis", "Elegí la salsa que quieras.", 12000),

  // Bebidas
  {
    id: "bb-coca-500",
    category: "Bebidas",
    name: "Línea Coca-Cola 500ml",
    description: "Gaseosa 500ml. Elegí el sabor al agregar.",
    imageUrl: "/assets/bebidas/coca500ml.png",
    basePrice: 3500,
    consultPrice: false,
    flowType: "variants",
    allowNote: false,
    available: true,
    optionGroups: [
      {
        id: "sabor-coca",
        title: "Elegí el sabor",
        type: "radio",
        required: true,
        options: SODA_OPTIONS,
      },
    ],
  },
  {
    id: "bb-coca-2l",
    category: "Bebidas",
    name: "Línea Coca-Cola 2L",
    description: "Gaseosa 2 litros. Elegí el sabor al agregar.",
    imageUrl: "/assets/bebidas/coca2lts.jpg",
    basePrice: 6000,
    consultPrice: false,
    flowType: "variants",
    allowNote: false,
    available: true,
    optionGroups: [
      {
        id: "sabor-coca",
        title: "Elegí el sabor",
        type: "radio",
        required: true,
        options: SODA_OPTIONS,
      },
    ],
  },
  {
    id: "bb-agua-saborizada",
    category: "Bebidas",
    name: "Línea Aquarius 500ml",
    description: "Agua saborizada 500ml. Elegí el sabor al agregar.",
    imageUrl: "/assets/bebidas/acuarius500ml.png",
    basePrice: 3000,
    consultPrice: false,
    flowType: "variants",
    allowNote: false,
    available: true,
    optionGroups: [
      {
        id: "sabor-aquarius",
        title: "Elegí el sabor",
        type: "radio",
        required: true,
        options: AQUARIUS_OPTIONS,
      },
    ],
  },
  {
    id: "bb-agua-saborizada-15l",
    category: "Bebidas",
    name: "Agua saborizada 1.5L",
    description: "Línea Aquarius de 1,5 litros. Elegí el sabor al agregar.",
    imageUrl: "/assets/bebidas/acuarius2lt.png",
    basePrice: 4500,
    consultPrice: false,
    flowType: "variants",
    allowNote: false,
    available: true,
    optionGroups: [
      {
        id: "sabor-aquarius",
        title: "Elegí el sabor",
        type: "radio",
        required: true,
        options: AQUARIUS_OPTIONS,
      },
    ],
  },
  {
    id: "bb-agua",
    category: "Bebidas",
    name: "Agua 500ml",
    description: "Elegí con gas o sin gas.",
    imageUrl: "/assets/bebidas/agua500ml.png",
    basePrice: 2500,
    consultPrice: false,
    flowType: "variants",
    allowNote: false,
    available: true,
    optionGroups: [
      {
        id: "tipo-agua",
        title: "Elegí el tipo",
        type: "radio",
        required: true,
        options: [
          { id: "agua-con-gas", label: "Con gas", priceDelta: 0 },
          { id: "agua-sin-gas", label: "Sin gas", priceDelta: 0 },
        ],
      },
    ],
  },
  // Cafetería
  makeCoffee("cf-cafe", "Café", "Café.", { tazon: 3500, mediano: 3000, jarrito: 2500 }),
  makeCoffee("cf-cortado", "Cortado", "Café con un toque de leche.", { tazon: 3500, mediano: 3000, jarrito: 2500 }),
  makeCoffee("cf-lagrima", "Lágrima", "Leche con un toque de café.", { tazon: 3500, mediano: 3000, jarrito: 2500 }),
  makeCoffee("cf-cafe-leche", "Café con Leche", "Café con leche.", { tazon: 3500, mediano: 3000, jarrito: 2500 }),
  makeCoffee("cf-latte-aguila", "Latte Águila", "Latte con chocolate Águila.", { tazon: 6000, mediano: 4500 }),
  makeCoffee("cf-latte-kinder", "Latte Kinder", "Latte con chocolate Kinder.", { tazon: 6000, mediano: 4500 }),
  makeSimple("cf-capuccino", "Cafetería", "Capuccino", "Café capuccino.", 5000),
  makeCoffee("cf-saborizado", "Café Saborizado", "Elegí caramelo, vainilla o avellana.", { tazon: 6000, mediano: 4500 }),
  makeSimple("cf-iced", "Cafetería", "Iced Coffee", "Café frío.", 5000),
  makeSimple("cf-iced-saborizado", "Cafetería", "Iced Coffee Saborizado", "Elegí caramelo, vainilla o avellana.", 6000),
  makeSimple("cf-frapuccino", "Cafetería", "Frapuccino", "Café frappé.", 6500),
  makeSimple("cf-affogato", "Cafetería", "Affogato", "Café con helado.", 7000),
  makeSimple("cf-submarino", "Cafetería", "Submarino", "Leche caliente con chocolate.", 5000),
  makeSimple("cf-chocolatada", "Cafetería", "Chocolatada", "Chocolatada.", 3500),
  makeSimple("cf-licuado", "Cafetería", "Licuado", "Elegí banana, frutilla o durazno.", 6000),
  makeSimple("cf-jugo", "Cafetería", "Jugo Exprimido", "Jugo de naranja exprimido.", 5000),

  // Infusiones
  makeSimple("in-te-saquitos", "Infusiones", "Té en Saquito", "Consultá las variedades.", 2500),
  makeSimple("in-te-leche", "Infusiones", "Té con Leche", "Té con leche.", 2800),
  makeSimple("in-te-hebras", "Infusiones", "Té en Hebras", "Consultá las variedades.", 4500),

  // Para el café
  makeSimple("pc-tostadas", "Para el Café", "Tostadas", "Con queso crema, mermelada, manteca o dulce de leche.", 3500),
  makeSimple("pc-medialunas", "Para el Café", "Medialunas", "Medialunas.", 2000),
  makeSimple("pc-medialunas-jamon-queso", "Para el Café", "Medialunas con Jamón y Queso", "Medialunas con jamón y queso.", 3500),
  makeSimple("pc-croissant", "Para el Café", "Croissant", "Croissant.", 4000),
  makeSimple("pc-croissant-ddl", "Para el Café", "Croissant con Dulce de Leche", "Croissant relleno con dulce de leche.", 5000),
  makeSimple("pc-roll-canela", "Para el Café", "Roll de Canela", "Roll de canela.", 5000),
  makeSimple("pc-pan-chocolate", "Para el Café", "Pan de Chocolate", "Pan de chocolate.", 5000),

  // Desayunos y team salado
  makeSimple("dm-clasico", "Desayunos & Meriendas", "Clásico", "Infusión y 2 medialunas.", 6500),
  makeSimple("dm-tradicional", "Desayunos & Meriendas", "Tradicional", "Infusión y tostadas con queso crema y mermelada o manteca y dulce de leche.", 6500),
  makeSimple("dm-tentacion", "Desayunos & Meriendas", "Tentación", "2 infusiones, medio tostado, torta a elección y 2 juguitos exprimidos de naranja.", 20000),
  makeSimple("dm-light", "Desayunos & Meriendas", "Light", "Infusión, tostadas integrales con queso crema y mermelada light, yogurt con granola.", 9000),
  makeSimple("dm-compartir", "Desayunos & Meriendas", "Para Compartir", "2 infusiones, 2 medialunas, medio tostado, porción de torta y exprimido.", 24000),
  makeSimple("ts-avocado", "Team Salado", "Avocado Toast", "Queso crema, palta y huevo revuelto.", 9000),
  makeSimple("ts-tostado-jamon-queso", "Team Salado", "Tostado de Jamón y Queso", "Pan de miga, pan árabe o pan de pizza.", 8000),
  makeSimple("ts-tostado-crudo-rucula", "Team Salado", "Tostado de Jamón Crudo, Queso y Rúcula", "Tostado de jamón crudo, queso y rúcula.", 12000),
  makeSimple("ts-tostado-chipa", "Team Salado", "Tostado de Pan de Chipa", "Tostado preparado con pan de chipa.", 10000),
  makeSimple("ts-croissant-crudo-rucula", "Team Salado", "Croissant con Jamón Crudo y Rúcula", "Croissant con jamón crudo y rúcula.", 10000),

  // Tortas, postres y sin TACC
  makeSimple("tp-matilda", "Tortas & Postres", "Matilda", "Bizcocho de chocolate húmedo, relleno y cubierto con crema bariloche.", null, true),
  makeSimple("tp-balcarse", "Tortas & Postres", "Torta Balcarce", "Bizcocho de vainilla, dulce de leche, merengue y crema chantilly.", null, true),
  makeSimple("tp-cheesecake-frutos-rojos", "Tortas & Postres", "Cheesecake de Frutos Rojos", "Estilo New York, con base de galletitas y mermelada de frutos rojos.", null, true),
  makeSimple("tp-tarta-franui", "Tortas & Postres", "Tarta Franui", "Marquise de chocolate, ganache, compota de frutos rojos y Franui.", null, true),
  makeSimple("tp-patagonia", "Tortas & Postres", "Torta Patagonia", "Bizcocho de chocolate, dulce de leche, frutos rojos, crema y ganache.", null, true),
  makeSimple("tp-pistacho", "Tortas & Postres", "Torta de Pistacho", "Biscuit de chocolate y mousses de pistacho y chocolate.", null, true),
  makeSimple("tp-lima", "Tortas & Postres", "Tarta de Lima", "Base de galletitas, lima, leche condensada y crema chantilly.", null, true),
  makeSimple("po-flan", "Tortas & Postres", "Flan", "Flan.", 5000),
  makeSimple("po-budin-pan", "Tortas & Postres", "Budín de Pan", "Budín de pan.", 5000),
  makeSimple("po-ensalada-frutas", "Tortas & Postres", "Ensalada de Frutas", "Ensalada de frutas.", 5000),
  makeSimple("po-frutillas", "Tortas & Postres", "Frutillas con Crema", "Frutillas con crema.", 8000),
  makeSimple("po-panqueques", "Tortas & Postres", "Panqueques con Dulce de Leche", "Panqueques con dulce de leche.", 5000),
  makeSimple("po-helado", "Tortas & Postres", "Helado (2 Bochas)", "Dos bochas de helado.", 5500),
  makeSimple("po-banana-split", "Tortas & Postres", "Banana Split", "Banana, helado, crema, dulce de leche, frutillas, obleas y chocolate.", 15000),
  makeSimple("po-chocotorta", "Tortas & Postres", "Chocotorta", "Crema, dulce de leche y galletitas Chocolinas mojadas en café.", 5000, false, false, "/assets/postres/chocotorta.png"),
  makeSimple("po-postre-oreo", "Tortas & Postres", "Postre Oreo", "Crema, dulce de leche, crema Oreo y galletitas Oreo.", 5000, false, false, "/assets/postres/oreo.png"),
  makeSimple("st-brownie", "Sin TACC", "Brownie con Nuez", "Brownie con nuez.", 10000),
  makeSimple("st-budin", "Sin TACC", "Budín", "Budín.", 5000),
  makeSimple("st-cookies", "Sin TACC", "Cookies", "Cookies sin TACC.", 8000),
  makeSimple("st-chipa", "Sin TACC", "Chipa x6", "Seis chipas.", 6000),
];