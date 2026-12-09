import { useState, useMemo } from "react";
import { X, Search } from "lucide-react";
import { formatARS } from "../utils/storeUtils";

// Tamaños y base son iguales en todas las pizzas; los derivamos de la primera disponible.
function getSizeOptions(allPizzas) {
  return (
    allPizzas[0]?.optionGroups?.find((g) => g.id === "tamano")?.options ?? []
  );
}

function getBaseOptions(allPizzas) {
  return (
    allPizzas[0]?.optionGroups?.find((g) => g.id === "base")?.options ?? []
  );
}

function getPriceForSize(pizza, sizeId) {
  return (
    pizza.optionGroups
      ?.find((g) => g.id === "tamano")
      ?.options?.find((o) => o.id === sizeId)?.price ?? null
  );
}

export function PizzaHalfModal({ product, allPizzas, onClose, onConfirmAdd }) {
  const sizeOptions = useMemo(() => getSizeOptions(allPizzas), [allPizzas]);
  const baseOptions = useMemo(() => getBaseOptions(allPizzas), [allPizzas]);

  const [selectedSize, setSelectedSize] = useState(sizeOptions[0]?.id ?? null);
  const [selectedBase, setSelectedBase] = useState(null);
  const [pair, setPair] = useState([]); // [pizza1.id, pizza2.id]
  const [filter, setFilter] = useState("");
  const [note, setNote] = useState("");

  const filteredPizzas = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return allPizzas;
    return allPizzas.filter((p) => p.name.toLowerCase().includes(q));
  }, [allPizzas, filter]);

  const handleTogglePizza = (pizzaId) => {
    setPair((prev) => {
      if (prev.includes(pizzaId)) return prev.filter((id) => id !== pizzaId);
      if (prev.length < 2) return [...prev, pizzaId];
      return [prev[1], pizzaId]; // descarta el primero, mantiene el segundo y agrega el nuevo
    });
  };

  const pizza1 = allPizzas.find((p) => p.id === pair[0]) ?? null;
  const pizza2 = allPizzas.find((p) => p.id === pair[1]) ?? null;

  const unitTotal = useMemo(() => {
    if (!pizza1 || !pizza2 || !selectedSize) return null;
    const p1 = getPriceForSize(pizza1, selectedSize);
    const p2 = getPriceForSize(pizza2, selectedSize);
    if (p1 === null || p2 === null) return null;
    return Math.round((p1 + p2) / 2);
  }, [pizza1, pizza2, selectedSize]);

  const selectedSizeLabel =
    sizeOptions.find((o) => o.id === selectedSize)?.label ?? "";
  const selectedBaseLabel =
    baseOptions.find((o) => o.id === selectedBase)?.label ?? "";

  const isValid = pair.length === 2 && selectedSize && selectedBase && unitTotal !== null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;

    onConfirmAdd({
      productId: `halfhalf_${pizza1.id}_${pizza2.id}`,
      category: product.category,
      name: `½ ${pizza1.name} + ½ ${pizza2.name}`,
      description: "",
      flowType: "variants",
      unitPrice: unitTotal,
      consultPrice: false,
      quantity: 1,
      selectedOptions: [
        { label: selectedSizeLabel, priceDelta: 0, qty: 1 },
        { label: selectedBaseLabel, priceDelta: 0, qty: 1 },
      ],
      note,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pizza-half-modal-title"
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl border border-border-subtle bg-surface shadow-xl sm:rounded-2xl"
      >
        {/* Cabecera */}
        <div className="flex items-start justify-between gap-3 border-b border-border-subtle bg-surface-alt/60 px-5 py-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-earth">
              Pizzas
            </span>
            <h2 id="pizza-half-modal-title" className="m-0 mt-0.5 text-lg font-extrabold text-ink">
              {product.name}
            </h2>
            <p className="mt-1 mb-0 text-xs text-ink-secondary sm:text-sm">
              Elegí 2 sabores ({pair.length}/2 seleccionados)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="cursor-pointer rounded-full p-1.5 text-ink-secondary hover:bg-earth-soft hover:text-ink"
          >
            <X size={20} />
          </button>
        </div>

        {/* Banner con la selección actual */}
        <div className="flex items-center justify-between gap-2 border-b border-border-subtle bg-brand-soft/60 px-5 py-2.5 text-xs sm:text-sm">
          <div className="font-semibold text-ink">
            {pair.length === 0 ? (
              <span className="font-normal text-ink-muted">Tocá 2 sabores abajo</span>
            ) : (
              <span className="text-brand">
                {[pizza1?.name, pizza2?.name].filter(Boolean).join(" + ")}
              </span>
            )}
          </div>
          {pair.length > 0 && (
            <button
              type="button"
              onClick={() => setPair([])}
              className="cursor-pointer font-semibold text-ink-secondary underline hover:text-ink"
            >
              Limpiar
            </button>
          )}
        </div>

        {/* Tamaño y base */}
        <div className="border-b border-border-subtle px-5 py-3 space-y-3">
          {/* Tamaño */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-ink">Tamaño</span>
              <span className="rounded-full bg-earth-soft px-2 py-0.5 text-[11px] font-semibold text-earth">
                Obligatorio
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {sizeOptions.map((opt) => {
                const active = selectedSize === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedSize(opt.id)}
                    className={`flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                      active
                        ? "border-brand bg-brand-soft text-brand"
                        : "border-border-subtle bg-surface text-ink-secondary hover:border-earth"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Al molde / A la piedra */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-ink">Estilo de masa</span>
              <span className="rounded-full bg-earth-soft px-2 py-0.5 text-[11px] font-semibold text-earth">
                Obligatorio
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {baseOptions.map((opt) => {
                const active = selectedBase === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedBase(opt.id)}
                    className={`flex cursor-pointer items-center justify-center rounded-xl border px-3 py-2 text-xs font-bold transition ${
                      active
                        ? "border-brand bg-brand-soft text-brand"
                        : "border-border-subtle bg-surface text-ink-secondary hover:border-earth"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Buscador */}
        <div className="border-b border-border-subtle px-5 py-2.5">
          <div className="flex items-center rounded-xl border border-border-subtle bg-page/60 px-3">
            <Search size={15} className="text-ink-muted" />
            <input
              type="search"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filtrar sabor (muzza, roquefort, pollo...)"
              className="w-full border-none bg-transparent px-2 py-2 text-sm text-ink outline-none"
            />
          </div>
        </div>

        {/* Lista de pizzas */}
        <div className="flex-1 overflow-y-auto px-5 py-3 space-y-4">
          <div className="divide-y divide-border-subtle rounded-xl border border-border-subtle">
            {filteredPizzas.map((pz) => {
              const isSelected = pair.includes(pz.id);
              const selectionOrder = pair.indexOf(pz.id) + 1;
              const sizePrice = getPriceForSize(pz, selectedSize);
              return (
                <div
                  key={pz.id}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm"
                >
                  <div>
                    <span className="font-medium text-ink">{pz.name}</span>
                    {sizePrice !== null && (
                      <span className="ml-2 text-xs text-ink-muted">
                        ½ {formatARS(Math.round(sizePrice / 2))}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleTogglePizza(pz.id)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold transition ${
                      isSelected
                        ? "bg-brand text-white"
                        : "border border-border-strong bg-surface-alt text-ink hover:border-brand"
                    }`}
                  >
                    {isSelected ? `Elegido (${selectionOrder}/2)` : "+ Elegir"}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="pizza-half-note"
              className="block text-sm font-bold text-ink"
            >
              Nota opcional
            </label>
            <input
              id="pizza-half-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ej: Sin aceitunas en la muzza..."
              className="w-full rounded-xl border border-border-subtle bg-page/50 px-3 py-2 text-sm text-ink outline-none focus:border-brand"
            />
          </div>
        </div>

        {/* Pie fijo */}
        <div className="border-t border-border-subtle bg-surface px-5 py-3.5">
          <button
            type="submit"
            disabled={!isValid}
            className="w-full cursor-pointer rounded-full bg-brand px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-45"
          >
            {isValid
              ? `Agregar al pedido • ${formatARS(unitTotal)}`
              : pair.length < 2
              ? `Elegí ${2 - pair.length} sabor${2 - pair.length === 1 ? "" : "es"} más`
              : "Seleccioná tamaño y estilo"}
          </button>
        </div>
      </form>
    </div>
  );
}
