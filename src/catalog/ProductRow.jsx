import { useState } from "react";
import { Image as ImageIcon, Plus, SlidersHorizontal, Check } from "lucide-react";
import { formatARS } from "../utils/storeUtils";

export function ProductRow({ product, onQuickAdd, onOpenModal }) {
  const [justAdded, setJustAdded] = useState(false);
  const [failedImageUrl, setFailedImageUrl] = useState(null);

  const isEmpanadaFlow =
    product.flowType === "empanada_single" ||
    product.flowType === "empanada_double" ||
    product.flowType === "empanada_dozen" ||
    product.flowType === "empanada_fixed";

  const isPizzaFlow = product.flowType === "pizza" || product.flowType === "pizza_half";

  const hasVariants =
    product.flowType === "variants" &&
    Array.isArray(product.optionGroups) &&
    product.optionGroups.length > 0;

  const requiresModal = isEmpanadaFlow || isPizzaFlow || hasVariants;
  const hasProductImage =
    product.imageUrl && failedImageUrl !== product.imageUrl;

  const handleAction = () => {
    if (requiresModal) {
      onOpenModal(product);
      return;
    }

    onQuickAdd({
      productId: product.id,
      category: product.category,
      name: product.name,
      description: product.description || "",
      flowType: "simple",
      unitPrice: product.basePrice,
      consultPrice: product.consultPrice,
      quantity: 1,
      selectedOptions: [],
      note: "",
    });

    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 900);
  };

  const getActionLabel = () => {
    if (justAdded) return "Agregado";
    if (isEmpanadaFlow) return "Elegir gustos";
    if (isPizzaFlow || hasVariants) return "Opciones";
    return "Agregar";
  };

  return (
    <article
      onClick={requiresModal ? () => onOpenModal(product) : undefined}
      className={`flex items-start justify-between gap-3 rounded-xl border border-border-subtle bg-surface p-3.5 transition sm:items-center sm:p-4 ${
        requiresModal
          ? "cursor-pointer hover:border-earth hover:bg-surface-alt/40"
          : "hover:border-border-strong"
      }`}
    >
      <div className="flex min-w-0 flex-1 items-start gap-3 sm:items-center">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-border-subtle bg-surface-alt sm:h-20 sm:w-20">
          {hasProductImage ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              loading="lazy"
              decoding="async"
              onError={() => setFailedImageUrl(product.imageUrl)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              role="img"
              aria-label={`Imagen no disponible para ${product.name}`}
              className="flex h-full w-full items-center justify-center text-ink-muted"
            >
              <ImageIcon size={22} aria-hidden="true" />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="m-0 text-sm font-bold text-ink sm:text-base">
              {product.name}
            </h3>
            {product.consultPrice && (
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                A consultar
              </span>
            )}
          </div>

          {product.description && (
            <p className="mt-1 mb-0 text-xs leading-relaxed text-ink-secondary sm:text-sm">
              {product.description}
            </p>
          )}

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="text-sm font-extrabold text-brand sm:text-base">
              {product.consultPrice
                ? "Precio a consultar"
                : `${product.pricePrefix ? `${product.pricePrefix} ` : ""}${formatARS(product.basePrice)}`}
            </span>
            {hasVariants && (
              <span className="text-xs text-ink-muted">• Personalizable</span>
            )}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handleAction();
        }}
        className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
          justAdded
            ? "bg-emerald-700 text-white"
            : requiresModal
            ? "border border-brand bg-brand-soft text-brand hover:bg-brand hover:text-white"
            : "bg-brand text-white hover:bg-brand-hover"
        }`}
      >
        {justAdded ? (
          <Check size={15} />
        ) : requiresModal ? (
          <SlidersHorizontal size={14} />
        ) : (
          <Plus size={15} />
        )}
        <span>{getActionLabel()}</span>
      </button>
    </article>
  );
}