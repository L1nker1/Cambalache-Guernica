import { useState, useEffect, useMemo } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { STORE_CONFIG } from "@/config/store.config";
import { loadMenuData } from "./services/menuService";
import { useCart } from "./hooks/useCart";
import { SplashIntro } from "./components/layout/SplashIntro";
import { StoreHeader } from "./components/layout/StoreHeader";
import { CategoryNav } from "./components/layout/CategoryNav";
import { HowToOrder } from "./components/layout/HowToOrder";
import { CategorySection } from "./catalog/CategorySection";
import { ProductModal } from "./modals/ProductModal";
import { EmpanadasModal } from "./modals/EmpanadasModal";
import { PizzaModal } from "./modals/PizzaModal";
import { PizzaHalfModal } from "./modals/PizzaHalfModal";
import { CartBar } from "./components/cart/CartBar";
import { CartDrawer } from "./components/cart/CartDrawer";

function prioritizeHalfAndHalfPizza(products) {
  const firstPizzaIndex = products.findIndex((product) => product.category === "Pizzas");
  const halfPizzaIndex = products.findIndex(
    (product) => product.category === "Pizzas" && product.flowType === "pizza_half"
  );

  if (firstPizzaIndex < 0 || halfPizzaIndex < 0 || firstPizzaIndex === halfPizzaIndex) {
    return products;
  }

  const orderedProducts = [...products];
  const [halfPizza] = orderedProducts.splice(halfPizzaIndex, 1);
  orderedProducts.splice(firstPizzaIndex, 0, halfPizza);
  return orderedProducts;
}

export function App() {
  const [menuState, setMenuState] = useState({
    products: [],
    categories: [],
    empanadaFlavors: [],
    loading: true,
  });

  const [activeCategory, setActiveCategory] = useState("Promociones");
  const [viewAll, setViewAll] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProductModal, setSelectedProductModal] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const {
    items,
    totalCount,
    subtotal,
    hasConsultItems,
    addItem,
    updateItemQuantity,
    updateItemNote,
    removeItem,
    clearCart,
    restoreItems,
  } = useCart();

  useEffect(() => {
    let mounted = true;
    loadMenuData().then((data) => {
      if (!mounted) return;
      const enableDocena = Boolean(STORE_CONFIG.features?.enableEmpanadaDocena);
      const pricesCsvUrl = STORE_CONFIG.googleSheets?.pricesCsvUrl?.trim();
      const docenaPrice = STORE_CONFIG.features?.empanadaDocenaPrice ?? 38000;

      const filteredProducts = data.products
        .filter((p) => (p.flowType === "empanada_dozen" ? enableDocena : true))
        .map((p) =>
          p.flowType === "empanada_dozen" && !pricesCsvUrl
            ? { ...p, basePrice: docenaPrice }
            : p
        );
      const orderedProducts = prioritizeHalfAndHalfPizza(filteredProducts);

      setMenuState({
        products: orderedProducts,
        categories: data.categories,
        empanadaFlavors: data.empanadaFlavors,
        loading: false,
      });
    });
    return () => {
      mounted = false;
    };
  }, []);

  const visibleSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    if (q) {
      const matches = menuState.products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.description || "").toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
      return [
        {
          id: "search-results",
          label: `Resultados para "${searchQuery.trim()}"`,
          subtitle: `${matches.length} producto(s)`,
          products: matches,
        },
      ];
    }

    if (viewAll) {
      return menuState.categories
        .map((cat) => ({
          ...cat,
          products: menuState.products.filter((p) => p.category === cat.id),
        }))
        .filter((sec) => sec.products.length > 0);
    }

    const currentCatMeta = menuState.categories.find((c) => c.id === activeCategory) || {
      id: activeCategory,
      label: activeCategory,
      subtitle: "",
    };

    return [
      {
        ...currentCatMeta,
        products: menuState.products.filter((p) => p.category === activeCategory),
      },
    ];
  }, [menuState, activeCategory, viewAll, searchQuery]);

  const isEmpanadaProduct =
    selectedProductModal &&
    (selectedProductModal.flowType === "empanada_single" ||
      selectedProductModal.flowType === "empanada_double" ||
      selectedProductModal.flowType === "empanada_dozen" ||
      selectedProductModal.flowType === "empanada_fixed");

  const isPizzaProduct = selectedProductModal?.flowType === "pizza";
  const isPizzaHalfProduct = selectedProductModal?.flowType === "pizza_half";

  const pizzas = useMemo(
    () =>
      menuState.products.filter(
        (p) => p.category === "Pizzas" && p.flowType === "pizza"
      ),
    [menuState.products]
  );

  return (
    <div className="min-h-screen bg-page pb-24 text-ink">
      <SplashIntro />

      <div className="mx-auto max-w-4xl px-3.5 pt-4 sm:px-6 sm:pt-6">
        <StoreHeader />

        <CategoryNav
          categories={menuState.categories}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          viewAll={viewAll}
          onToggleViewAll={setViewAll}
        />

        {!searchQuery && <HowToOrder />}

        <main className="mt-2">
          {menuState.loading ? (
            <div className="mt-6 rounded-xl border border-border-subtle bg-surface p-6 text-center text-sm font-semibold text-ink-secondary">
              Cargando carta...
            </div>
          ) : visibleSections.length === 0 ||
            visibleSections.every((s) => s.products.length === 0) ? (
            <div className="mt-6 rounded-xl border border-dashed border-border-strong bg-surface p-8 text-center">
              <p className="m-0 text-sm font-semibold text-ink-secondary">
                No se encontraron productos para esa búsqueda.
              </p>
            </div>
          ) : (
            visibleSections.map((section) => (
              <CategorySection
                key={section.id}
                title={section.label}
                subtitle={section.subtitle}
                products={section.products}
                onQuickAdd={addItem}
                onOpenModal={(prod) => setSelectedProductModal(prod)}
              />
            ))
          )}
        </main>
      </div>

      {selectedProductModal && isEmpanadaProduct && (
        <EmpanadasModal
          product={selectedProductModal}
          flavors={menuState.empanadaFlavors}
          onClose={() => setSelectedProductModal(null)}
          onConfirmAdd={addItem}
        />
      )}

      {selectedProductModal && isPizzaProduct && (
        <PizzaModal
          product={selectedProductModal}
          onClose={() => setSelectedProductModal(null)}
          onConfirmAdd={addItem}
        />
      )}

      {selectedProductModal && isPizzaHalfProduct && (
        <PizzaHalfModal
          product={selectedProductModal}
          allPizzas={pizzas}
          onClose={() => setSelectedProductModal(null)}
          onConfirmAdd={addItem}
        />
      )}

      {selectedProductModal && !isEmpanadaProduct && !isPizzaProduct && !isPizzaHalfProduct && (
        <ProductModal
          product={selectedProductModal}
          onClose={() => setSelectedProductModal(null)}
          onConfirmAdd={addItem}
        />
      )}

      <a
        href={`https://wa.me/${STORE_CONFIG.whatsappNumber.replace(/\D/g, "")}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir WhatsApp de Cambalache Restó & Café"
        title="Contactanos por WhatsApp"
        className={`fixed left-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#1ebe5d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
          totalCount > 0 ? "bottom-20" : "bottom-5"
        }`}
      >
        <MessageCircle size={30} strokeWidth={2.25} />
        <Phone size={13} strokeWidth={3} className="absolute" />
      </a>

      <CartBar
        totalCount={totalCount}
        subtotal={subtotal}
        hasConsultItems={hasConsultItems}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={items}
        subtotal={subtotal}
        hasConsultItems={hasConsultItems}
        onUpdateQty={updateItemQuantity}
        onUpdateNote={updateItemNote}
        onRemoveItem={removeItem}
        onClearCart={clearCart}
        onRestoreCart={restoreItems}
      />
    </div>
  );
}

export default App;