import { ShoppingBag, ChevronRight } from "lucide-react";
import { formatARS } from "../../utils/storeUtils";

export function CartBar({
  totalCount,
  subtotal,
  hasConsultItems,
  onOpenCart,
}) {
  if (totalCount <= 0) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border-subtle bg-surface/95 px-4 py-3 shadow-lg backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-3">
        <button
          type="button"
          onClick={onOpenCart}
          className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-full bg-brand px-5 py-3 text-white shadow-md transition hover:bg-brand-hover"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-white/20 px-2 text-xs font-extrabold">
              {totalCount}
            </span>
            <ShoppingBag size={18} />
            <span className="text-sm font-bold">Ver pedido</span>
          </div>

          <div className="flex items-center gap-1.5 text-sm font-extrabold">
            <span>
              {formatARS(subtotal)}
              {hasConsultItems ? " + consultar" : ""}
            </span>
            <ChevronRight size={18} />
          </div>
        </button>
      </div>
    </div>
  );
}