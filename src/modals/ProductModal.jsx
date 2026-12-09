import { useState, useMemo } from "react";
import { X, Minus, Plus } from "lucide-react";
import { formatARS } from "../utils/storeUtils";

export function ProductModal({ product, onClose, onConfirmAdd }) {
  // Inicializar radios obligatorios con la primera opción disponible (o la de delta 0 si existe)
  const initialRadios = useMemo(() => {
    const defaults = {};
    for (const group of product.optionGroups || []) {
      if (group.type === "radio" && group.options?.length > 0) {
        const zeroDelta = group.options.find((o) => Number(o.priceDelta) === 0);
        defaults[group.id] = (zeroDelta || group.options[0]).id;
      }
    }
    return defaults;
  }, [product]);

  const [radioSelections, setRadioSelections] = useState(initialRadios);
  const [counterSelections, setCounterSelections] = useState({}); // { optionId: qty }
  const [textSelections, setTextSelections] = useState({});       // { groupId: string }
  const [note, setNote] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [failedImageUrl, setFailedImageUrl] = useState(null);

  const handleCounterChange = (optionId, delta, maxQty = 10) => {
    setCounterSelections((prev) => {
      const current = prev[optionId] || 0;
      const next = Math.max(0, Math.min(maxQty, current + delta));
      return { ...prev, [optionId]: next };
    });
  };

  const { selectedOptionsList, unitTotal } = useMemo(() => {
    const list = [];
    let deltaSum = 0;
    const base = product.consultPrice ? 0 : Number(product.basePrice || 0);

    for (const group of product.optionGroups || []) {
      if (group.type === "radio") {
        const chosenId = radioSelections[group.id];
        const opt = group.options?.find((o) => o.id === chosenId);
        if (opt) {
          const delta =
            opt.price != null
              ? Number(opt.price) - base
              : Number(opt.priceDelta || 0);
          deltaSum += delta;
          list.push({
            groupTitle: group.title,
            label: opt.label,
            priceDelta: delta,
            qty: 1,
          });
        }
      } else if (group.type === "counter" || group.type === "checkbox") {
        for (const opt of group.options || []) {
          const qty = counterSelections[opt.id] || 0;
          if (qty > 0) {
            const delta = Number(opt.priceDelta || 0);
            deltaSum += delta * qty;
            list.push({
              groupTitle: group.title,
              label: opt.label,
              priceDelta: delta,
              qty,
            });
          }
        }
      } else if (group.type === "textarea") {
        const text = (textSelections[group.id] || "").trim();
        if (text) {
          list.push({
            groupTitle: group.title,
            label: `Gustos: ${text}`,
            priceDelta: 0,
            qty: 1,
          });
        }
      }
    }

    return {
      selectedOptionsList: list,
      unitTotal: product.consultPrice ? null : Math.max(0, base + deltaSum),
    };
  }, [product, radioSelections, counterSelections, textSelections]);

  const canSubmit = (product.optionGroups || []).every((group) => {
    if (!group.required) return true;
    if (group.type === "textarea") {
      return Boolean((textSelections[group.id] || "").trim());
    }
    return true; // radio siempre tiene un default seleccionado
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onConfirmAdd({
      productId: product.id,
      category: product.category,
      name: product.name,
      description: product.description || "",
      flowType: "variants",
      unitPrice: unitTotal,
      consultPrice: product.consultPrice,
      quantity,
      selectedOptions: selectedOptionsList,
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
      aria-labelledby="product-modal-title"
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl border border-border-subtle bg-surface shadow-xl sm:rounded-2xl"
      >
        {product.imageUrl && failedImageUrl !== product.imageUrl && (
          <div className="h-48 w-full shrink-0 border-b border-border-subtle bg-page/50 sm:h-56">
            <img
              src={product.imageUrl}
              alt={product.name}
              decoding="async"
              onError={() => setFailedImageUrl(product.imageUrl)}
              className="h-full w-full object-contain"
            />
          </div>
        )}

        <div className="flex items-start justify-between gap-3 border-b border-border-subtle bg-surface-alt/60 px-5 py-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-earth">
              {product.category}
            </span>
            <h2 id="product-modal-title" className="m-0 mt-0.5 text-lg font-extrabold text-ink">
              {product.name}
            </h2>
            {product.description && (
              <p className="mt-1 mb-0 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                {product.description}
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

        {/* Cuerpo scrollable */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
          {(product.optionGroups || []).map((group) => (
            <div key={group.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="m-0 text-sm font-bold text-ink">{group.title}</h3>
                {group.required && (
                  <span className="rounded-full bg-earth-soft px-2 py-0.5 text-[11px] font-semibold text-earth">
                    Obligatorio
                  </span>
                )}
              </div>

              {group.type === "textarea" ? (
                <textarea
                  rows={3}
                  value={textSelections[group.id] || ""}
                  onChange={(e) =>
                    setTextSelections((prev) => ({ ...prev, [group.id]: e.target.value }))
                  }
                  placeholder={group.placeholder || "Escribí los gustos que querés…"}
                  className="w-full rounded-xl border border-border-subtle bg-page/50 p-2.5 text-sm text-ink outline-none focus:border-brand"
                />
              ) : (
              <div className="divide-y divide-border-subtle rounded-xl border border-border-subtle bg-page/40">
                {(group.options || []).map((opt) => {
                  const delta = Number(opt.priceDelta || 0);
                  const deltaFormatted =
                    opt.price != null
                      ? formatARS(Number(opt.price))
                      : delta === 0
                      ? "Incluido"
                      : delta > 0
                      ? `+${formatARS(delta)}`
                      : formatARS(delta);

                  if (group.type === "radio") {
                    const checked = radioSelections[group.id] === opt.id;
                    return (
                      <label
                        key={opt.id}
                        className="flex cursor-pointer items-center justify-between gap-3 px-3.5 py-2.5 text-sm hover:bg-surface-alt/50"
                      >
                        <div className="flex items-center gap-2.5">
                          <input
                            type="radio"
                            name={group.id}
                            checked={checked}
                            onChange={() =>
                              setRadioSelections((prev) => ({
                                ...prev,
                                [group.id]: opt.id,
                              }))
                            }
                            className="h-4 w-4 accent-brand"
                          />
                          <span className="font-medium text-ink">{opt.label}</span>
                        </div>
                        <span className="text-xs font-semibold text-ink-secondary">
                          {deltaFormatted}
                        </span>
                      </label>
                    );
                  }

                  const qty = counterSelections[opt.id] || 0;
                  const maxQty = opt.maxQty || 10;

                  return (
                    <div
                      key={opt.id}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm"
                    >
                      <div>
                        <div className="font-medium text-ink">{opt.label}</div>
                        <div className="text-xs font-semibold text-ink-secondary">
                          {deltaFormatted}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCounterChange(opt.id, -1, maxQty)}
                          disabled={qty === 0}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-surface text-ink disabled:opacity-35"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-5 text-center text-sm font-bold text-ink">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCounterChange(opt.id, 1, maxQty)}
                          disabled={qty >= maxQty}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-brand text-white disabled:opacity-35"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              )}
            </div>
          ))}

          {product.allowNote && (
            <div className="space-y-1.5">
              <label
                htmlFor="product-note-input"
                className="block text-sm font-bold text-ink"
              >
                Aclaraciones o notas (opcional)
              </label>
              <textarea
                id="product-note-input"
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ej: Sin cebolla, punto jugoso, sin aceitunas..."
                className="w-full rounded-xl border border-border-subtle bg-page/50 p-2.5 text-sm text-ink outline-none focus:border-brand"
              />
            </div>
          )}
        </div>

        {/* Pie fijo con selector de unidades y confirmación */}
        <div className="flex items-center justify-between gap-3 border-t border-border-subtle bg-surface px-5 py-3.5">
          <div className="flex items-center gap-2 rounded-full border border-border-strong bg-surface-alt px-2 py-1">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-surface text-ink"
              aria-label="Restar unidad"
            >
              <Minus size={14} />
            </button>
            <span className="w-6 text-center text-sm font-extrabold text-ink">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-surface text-ink"
              aria-label="Sumar unidad"
            >
              <Plus size={14} />
            </button>
          </div>

          <button
            type="submit"
            disabled={!canSubmit}
            className="flex-1 cursor-pointer rounded-full bg-brand px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-40"
          >
            {!canSubmit
              ? "Completá los campos obligatorios"
              : product.consultPrice
              ? "Agregar (A consultar)"
              : `Agregar • ${formatARS(unitTotal * quantity)}`}
          </button>
        </div>
      </form>
    </div>
  );
}