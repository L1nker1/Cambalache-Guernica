import { useState, useMemo } from "react";
import { X, Minus, Plus } from "lucide-react";
import { formatARS } from "../utils/storeUtils";

export function PizzaModal({ product, onClose, onConfirmAdd }) {
  const tamanoGroup = product.optionGroups?.find((g) => g.id === "tamano");
  const baseGroup = product.optionGroups?.find((g) => g.id === "base");

  const [selectedSize, setSelectedSize] = useState(tamanoGroup?.options?.[0]?.id ?? null);
  const [selectedBase, setSelectedBase] = useState(null);
  const [note, setNote] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [failedImageUrl, setFailedImageUrl] = useState(null);

  const sizeOpt = tamanoGroup?.options?.find((o) => o.id === selectedSize) ?? null;
  const baseOpt = baseGroup?.options?.find((o) => o.id === selectedBase) ?? null;
  const unitTotal = sizeOpt?.price ?? null;

  const canSubmit = Boolean(selectedSize && selectedBase && unitTotal !== null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!canSubmit) return;

    onConfirmAdd({
      productId: product.id,
      category: product.category,
      name: product.name,
      description: product.description || "",
      flowType: "variants",
      unitPrice: unitTotal,
      consultPrice: false,
      quantity,
      selectedOptions: [
        { label: sizeOpt.label, priceDelta: 0, qty: 1 },
        { label: baseOpt.label, priceDelta: 0, qty: 1 },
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
      aria-labelledby="pizza-modal-title"
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl border border-border-subtle bg-surface shadow-xl sm:rounded-2xl"
      >
        {product.imageUrl && failedImageUrl !== product.imageUrl && (
          <div className="h-40 w-full shrink-0 border-b border-border-subtle bg-page/50 sm:h-48">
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
            <h2 id="pizza-modal-title" className="m-0 mt-0.5 text-lg font-extrabold text-ink">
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

        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
          {/* Tamaño */}
          {tamanoGroup && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="m-0 text-sm font-bold text-ink">{tamanoGroup.title}</h3>
                <span className="rounded-full bg-earth-soft px-2 py-0.5 text-[11px] font-semibold text-earth">
                  Obligatorio
                </span>
              </div>
              <div className="divide-y divide-border-subtle rounded-xl border border-border-subtle bg-page/40">
                {tamanoGroup.options.map((opt) => (
                  <label
                    key={opt.id}
                    className="flex cursor-pointer items-center justify-between gap-3 px-3.5 py-2.5 text-sm hover:bg-surface-alt/50"
                  >
                    <div className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        name="tamano"
                        checked={selectedSize === opt.id}
                        onChange={() => setSelectedSize(opt.id)}
                        className="h-4 w-4 accent-brand"
                      />
                      <span className="font-medium text-ink">{opt.label}</span>
                    </div>
                    <span className="text-xs font-semibold text-ink-secondary">
                      {formatARS(opt.price)}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Al molde / A la piedra */}
          {baseGroup && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="m-0 text-sm font-bold text-ink">{baseGroup.title}</h3>
                <span className="rounded-full bg-earth-soft px-2 py-0.5 text-[11px] font-semibold text-earth">
                  Obligatorio
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {baseGroup.options.map((opt) => {
                  const active = selectedBase === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedBase(opt.id)}
                      className={`flex cursor-pointer items-center justify-center rounded-xl border px-3 py-2.5 text-sm font-bold transition ${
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
          )}

          {/* Nota */}
          {product.allowNote && (
            <div className="space-y-1.5">
              <label
                htmlFor="pizza-note-input"
                className="block text-sm font-bold text-ink"
              >
                Aclaraciones o notas (opcional)
              </label>
              <textarea
                id="pizza-note-input"
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ej: Sin aceitunas, extra queso..."
                className="w-full rounded-xl border border-border-subtle bg-page/50 p-2.5 text-sm text-ink outline-none focus:border-brand"
              />
            </div>
          )}
        </div>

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
            <span className="w-6 text-center text-sm font-extrabold text-ink">{quantity}</span>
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
            {canSubmit
              ? `Agregar • ${formatARS(unitTotal * quantity)}`
              : "Seleccioná opciones"}
          </button>
        </div>
      </form>
    </div>
  );
}
