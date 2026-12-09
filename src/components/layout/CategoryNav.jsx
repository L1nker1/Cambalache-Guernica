import { Search, X } from "lucide-react";
import { STORE_CONFIG } from "../../config/store.config";

export function CategoryNav({
  categories,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  viewAll,
  onToggleViewAll,
}) {
  const showAllTab = Boolean(STORE_CONFIG.features?.showAllTab);
  const filterTabs = categories.map((category) => ({
    ...category,
    type: "category",
  }));
  if (showAllTab) {
    filterTabs.push({ id: "view-all", label: "Ver toda la carta", type: "all" });
  }
  const splitIndex = Math.ceil(filterTabs.length / 2);
  const filterRows = [
    filterTabs.slice(0, splitIndex),
    filterTabs.slice(splitIndex),
  ];

  return (
    <nav className="mt-3.5 flex flex-col gap-3" aria-label="Categorías del menú">
      <div className="flex items-center rounded-xl border border-border-subtle bg-surface px-3 shadow-sm focus-within:border-brand">
        <Search size={17} className="shrink-0 text-ink-muted" />
        <input
          type="search"
          className="w-full border-none bg-transparent px-2.5 py-2.5 text-sm text-ink outline-none placeholder:text-ink-muted"
          placeholder="Buscar en toda la carta (pizzas, empanadas, hamburguesas, milanesas...)"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Buscar producto"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label="Limpiar búsqueda"
            className="inline-flex cursor-pointer p-1 text-ink-muted hover:text-ink"
          >
            <X size={16} />
          </button>
        )}
      </div>

      <div className="overflow-x-auto pb-1">
        <div className="flex min-w-max flex-col gap-2">
          {filterRows.map((row, rowIndex) => (
            <div key={rowIndex} className="flex gap-2">
              {row.map((tab) => {
                const isAllTab = tab.type === "all";
                const isActive = isAllTab
                  ? viewAll
                  : !viewAll &&
                    !searchQuery.trim() &&
                    activeCategory === tab.id;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      onSearchChange("");
                      if (isAllTab) {
                        onToggleViewAll(true);
                      } else {
                        if (viewAll) onToggleViewAll(false);
                        onSelectCategory(tab.id);
                      }
                    }}
                    className={`cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                      isAllTab ? "border-dashed" : ""
                    } ${
                      isActive
                        ? "border-brand bg-brand text-white"
                        : "border-border-subtle bg-surface text-ink-secondary hover:border-earth hover:text-ink"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}