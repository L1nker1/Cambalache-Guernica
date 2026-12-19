import { useState, useMemo } from "react";
import { X, Minus, Plus, Search } from "lucide-react";
import { formatARS } from "../utils/storeUtils";

function FlavorImage({ image, name }) {
  const [failed, setFailed] = useState(false);
  if (failed || !image) {
    return (
      <div className="w-14 h-14 rounded-lg bg-earth-soft flex-shrink-0 flex items-center justify-center text-2xl">
        🥟
      </div>
    );
  }
  return (
    <img
      src={image}
      alt={name}
      onError={() => setFailed(true)}
      className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
    />
  );
}

export function EmpanadasModal({ product, flavors, onClose, onConfirmAdd }) {
  const mode = product.flowType; // "empanada_single" | "empanada_double" | "empanada_dozen" | "empanada_fixed"
  // Para empanada_dozen el límite es siempre 12; empanada_fixed usa el campo empanadaCount del producto
  const targetCount = mode === "empanada_dozen" ? 12 : (product.empanadaCount ?? 12);
  const baseGroups = (product.optionGroups || []).filter((g) => /^base/.test(g.id));
  const [selectedBases, setSelectedBases] = useState({});
  const [filter, setFilter] = useState("");
  const [countsByMode, setCountsByMode] = useState({ horneada: {}, frita: {} });
  const [doublePairByMode, setDoublePairByMode] = useState({ horneada: [], frita: [] });
  const [note, setNote] = useState("");
  const [cooking, setCooking] = useState("horneada");

  const counts = countsByMode[cooking];
  const doublePair = doublePairByMode[cooking];

  const setCounts = (updater) =>
    setCountsByMode((prev) => ({
      ...prev,
      [cooking]: typeof updater === "function" ? updater(prev[cooking]) : updater,
    }));

  const setDoublePair = (updater) =>
    setDoublePairByMode((prev) => ({
      ...prev,
      [cooking]: typeof updater === "function" ? updater(prev[cooking]) : updater,
    }));

  const filteredFlavors = useMemo(() => {
    const q = filter.trim().toLowerCase();
    const list = cooking === "frita" ? flavors.filter((f) => f.fried) : flavors;
    if (!q) return list;
    return list.filter((f) => f.name.toLowerCase().includes(q));
  }, [flavors, filter, cooking]);

  const totalSelected = useMemo(
    () => Object.values(counts).reduce((acc, n) => acc + n, 0),
    [counts]
  );

  const totalSelectedAll = useMemo(
    () =>
      Object.values(countsByMode.horneada).reduce((acc, n) => acc + n, 0) +
      Object.values(countsByMode.frita).reduce((acc, n) => acc + n, 0),
    [countsByMode]
  );

  const handleCookingChange = (val) => {
    setCooking(val);
  };

  const handleAdjustCount = (flavor, delta) => {
    setCounts((prev) => {
      const current = prev[flavor] || 0;
      if ((mode === "empanada_dozen" || mode === "empanada_fixed") && delta > 0 && totalSelected >= targetCount) {
        return prev;
      }
      const next = Math.max(0, current + delta);
      const updated = { ...prev };
      if (next === 0) {
        delete updated[flavor];
      } else {
        updated[flavor] = next;
      }
      return updated;
    });
  };

  const handleToggleDoubleFlavor = (flavor) => {
    setDoublePair((prev) => {
      if (prev.length < 2) return [...prev, flavor];
      return [prev[1], flavor];
    });
  };

  const baseOk = baseGroups.length === 0 || baseGroups.every((g) => selectedBases[g.id] != null);

  const isValid =
    baseOk &&
    (mode === "empanada_double"
      ? doublePair.length === 2
      : mode === "empanada_dozen" || mode === "empanada_fixed"
      ? totalSelected === targetCount
      : totalSelectedAll >= 1);

  const computedTotal = useMemo(() => {
    const base = Number(product.basePrice || 0);
    if (mode === "empanada_single") return base * totalSelectedAll;
    return base;
  }, [mode, product.basePrice, totalSelectedAll]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;

    const baseSelectedOptions = baseGroups
      .filter((g) => selectedBases[g.id] != null)
      .map((g) => ({ groupTitle: g.title, label: selectedBases[g.id].label, priceDelta: 0, qty: 1 }));

    if (mode === "empanada_double") {
      onConfirmAdd({
        productId: product.id,
        category: product.category,
        name: product.name,
        description: "",
        flowType: "empanada_double",
        unitPrice: Number(product.basePrice || 0),
        consultPrice: false,
        quantity: 1,
        selectedOptions: baseSelectedOptions,
        flavors: {
          mode: "double",
          pair: doublePair,
          cooking,
        },
        note,
      });
      onClose();
      return;
    }

    const breakdown = Object.entries(counts)
      .filter(([, qty]) => qty > 0)
      .map(([flavor, qty]) => ({ flavor, qty }));

    if (mode === "empanada_dozen" || mode === "empanada_fixed") {
      onConfirmAdd({
        productId: product.id,
        category: product.category,
        name: product.name,
        description: "",
        flowType: mode,
        unitPrice: Number(product.basePrice || 0),
        consultPrice: false,
        quantity: 1,
        selectedOptions: baseSelectedOptions,
        flavors: {
          mode: mode === "empanada_dozen" ? "dozen" : "fixed",
          breakdown,
          cooking,
        },
        note,
      });
    } else {
      const base = Number(product.basePrice || 0);
      for (const cookingMode of ["horneada", "frita"]) {
        const modeBreakdown = Object.entries(countsByMode[cookingMode])
          .filter(([, qty]) => qty > 0)
          .map(([flavor, qty]) => ({ flavor, qty }));
        if (modeBreakdown.length === 0) continue;
        const modeTotal = modeBreakdown.reduce((acc, { qty }) => acc + qty, 0);
        onConfirmAdd({
          productId: product.id,
          category: product.category,
          name: `Empanadas (${modeTotal} un.)`,
          description: "",
          flowType: "empanada_single",
          unitPrice: base * modeTotal,
          consultPrice: false,
          quantity: 1,
          selectedOptions: baseSelectedOptions,
          flavors: {
            mode: "single",
            breakdown: modeBreakdown,
            cooking: cookingMode,
          },
          note,
        });
      }
    }

    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="empanadas-modal-title"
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
              Empanadas • {cooking === "horneada" ? "Horno" : "Frita"}
            </span>
            <h2 id="empanadas-modal-title" className="m-0 mt-0.5 text-lg font-extrabold text-ink">
              {product.name}
            </h2>
            {mode === "empanada_double" && (
              <p className="mt-1 mb-0 text-xs text-ink-secondary sm:text-sm">
                Elegí 2 gustos ({doublePair.length}/2 seleccionados)
              </p>
            )}
            {(mode === "empanada_dozen" || mode === "empanada_fixed") && (
              <div className="mt-2 w-52 max-w-full">
                <div className="mb-1 flex justify-between text-xs font-semibold text-ink-secondary">
                  <span>Progreso</span>
                  <span>{totalSelected} / {targetCount} empanadas</span>
                </div>
                <div
                  role="progressbar"
                  aria-label="Empanadas seleccionadas"
                  aria-valuemin={0}
                  aria-valuemax={targetCount}
                  aria-valuenow={totalSelected}
                  aria-valuetext={`${totalSelected} de ${targetCount} empanadas`}
                  className="h-2 overflow-hidden rounded-full bg-border-subtle"
                >
                  <div
                    className="h-full rounded-full bg-brand transition-[width] duration-200"
                    style={{ width: `${(totalSelected / targetCount) * 100}%` }}
                  />
                </div>
              </div>
            )}
            {mode === "empanada_single" && (
              <p className="mt-1 mb-0 text-xs text-ink-secondary sm:text-sm">
                {formatARS(product.basePrice)} c/u — Seleccionadas: {totalSelectedAll}
              </p>
            )}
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

        {/* Estado visual para Empanada Doble */}
        {mode === "empanada_double" && (
          <div className="flex items-center justify-between gap-2 border-b border-border-subtle bg-brand-soft/60 px-5 py-2.5 text-xs sm:text-sm">
            <div className="font-semibold text-ink">
              Gustos:{" "}
              {doublePair.length === 0 ? (
                <span className="font-normal text-ink-muted">Tocá 2 gustos abajo</span>
              ) : (
                <span className="text-brand">{doublePair.join(" + ")}</span>
              )}
            </div>
            {doublePair.length > 0 && (
              <button
                type="button"
                onClick={() => setDoublePair([])}
                className="cursor-pointer font-semibold text-ink-secondary underline hover:text-ink"
              >
                Limpiar
              </button>
            )}
          </div>
        )}

        {/* Selectores de estilo de masa (uno por pizza cuando la promo incluye pizzas) */}
        {baseGroups.length > 0 && (
          <div className="border-b border-border-subtle px-5 py-3 space-y-3">
            {baseGroups.length > 1 && (
              <p className="m-0 text-xs font-bold text-ink">Estilo de masa</p>
            )}
            {baseGroups.map((group) => {
              const selectedOpt = selectedBases[group.id] ?? null;
              return (
                <div key={group.id}>
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-xs font-semibold text-ink-secondary">{group.title}</span>
                    <span className="rounded-full bg-earth-soft px-2 py-0.5 text-[11px] font-semibold text-earth">
                      Obligatorio
                    </span>
                  </div>
                  <div className="flex gap-2">
                    {group.options.map((opt) => {
                      const active = selectedOpt?.id === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setSelectedBases((prev) => ({ ...prev, [group.id]: opt }))
                          }
                          className={`flex-1 cursor-pointer rounded-xl border px-3 py-2 text-sm font-bold transition ${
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
              );
            })}
          </div>
        )}

        {/* Cocción */}
        <div className="border-b border-border-subtle px-5 py-2.5">
          <div className="flex gap-2">
            {["horneada", "frita"].map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => handleCookingChange(opt)}
                className={`flex-1 cursor-pointer rounded-xl border px-3 py-2 text-sm font-bold capitalize transition ${
                  cooking === opt
                    ? "border-brand bg-brand-soft text-brand"
                    : "border-border-subtle bg-surface text-ink-secondary hover:border-earth"
                }`}
              >
                {opt === "horneada" ? "Horneada" : "Frita"}
              </button>
            ))}
          </div>
        </div>

        {/* Buscador de gustos */}
        <div className="border-b border-border-subtle px-5 py-2.5">
          <div className="flex items-center rounded-xl border border-border-subtle bg-page/60 px-3">
            <Search size={15} className="text-ink-muted" />
            <input
              type="search"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filtrar gusto (carne, pollo, humita, caprese...)"
              className="w-full border-none bg-transparent px-2 py-2 text-sm text-ink outline-none"
            />
          </div>
        </div>

        {/* Lista de gustos — grid de cards */}
        <div className="flex-1 overflow-y-auto px-5 py-3 space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {filteredFlavors.map((flavor) => {
              if (mode === "empanada_double") {
                const selectedTimes = doublePair.filter((f) => f === flavor.name).length;
                return (
                  <button
                    key={flavor.name}
                    type="button"
                    onClick={() => handleToggleDoubleFlavor(flavor.name)}
                    className={`relative text-left rounded-xl border p-2.5 transition flex flex-col gap-2 cursor-pointer ${
                      selectedTimes > 0
                        ? "border-brand bg-brand-soft"
                        : "border-border-subtle bg-surface hover:border-earth"
                    }`}
                  >
                    {selectedTimes > 0 && (
                      <div className="absolute top-2 right-2 bg-brand text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                        {selectedTimes}
                      </div>
                    )}
                    <FlavorImage image={flavor.image} name={flavor.name} />
                    <div>
                      <div className="text-xs font-bold text-ink leading-tight">{flavor.name}</div>
                      <div className="text-[11px] text-ink-secondary mt-0.5 line-clamp-2 leading-tight">
                        {flavor.description}
                      </div>
                    </div>
                  </button>
                );
              }

              const qty = counts[flavor.name] || 0;
              const disablePlus =
                (mode === "empanada_dozen" || mode === "empanada_fixed") &&
                totalSelected >= targetCount;

              return (
                <div
                  key={flavor.name}
                  className={`rounded-xl border p-2.5 flex flex-col gap-2 transition ${
                    qty > 0 ? "border-brand bg-brand-soft/40" : "border-border-subtle bg-surface"
                  }`}
                >
                  <div className="flex gap-2 items-start">
                    <FlavorImage image={flavor.image} name={flavor.name} />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-ink leading-tight">{flavor.name}</div>
                      <div className="text-[11px] text-ink-secondary mt-0.5 line-clamp-2 leading-tight">
                        {flavor.description}
                      </div>
                      {mode === "empanada_single" && (
                        <div className="text-xs font-bold text-brand mt-1">
                          {formatARS(product.basePrice)}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => handleAdjustCount(flavor.name, -1)}
                      disabled={qty === 0}
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-surface text-ink disabled:opacity-35"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="w-5 text-center text-sm font-bold text-ink">{qty}</span>
                    <button
                      type="button"
                      onClick={() => handleAdjustCount(flavor.name, 1)}
                      disabled={disablePlus}
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-brand text-white disabled:opacity-35"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="empanadas-note-input" className="block text-sm font-bold text-ink">
              Nota opcional
            </label>
            <input
              id="empanadas-note-input"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ej: Bien doradas, marcar las picantes..."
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
              ? `Agregar al pedido • ${formatARS(computedTotal)}`
              : mode === "empanada_double"
              ? `Elegí ${2 - doublePair.length} gusto(s) más`
              : mode === "empanada_dozen" || mode === "empanada_fixed"
              ? `Faltan ${targetCount - totalSelected} empanada${targetCount - totalSelected !== 1 ? "s" : ""}`
              : "Elegí al menos 1 empanada"}
          </button>
        </div>
      </form>
    </div>
  );
}