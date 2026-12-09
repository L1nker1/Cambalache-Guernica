import { ProductRow } from "./ProductRow";

export function CategorySection({
  title,
  subtitle,
  products,
  onQuickAdd,
  onOpenModal,
}) {
  if (!products || products.length === 0) return null;

  return (
    <section className="mt-5">
      <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-2 border-b border-border-subtle pb-2">
        <h2 className="m-0 text-base font-extrabold tracking-tight text-ink sm:text-lg">
          {title}
        </h2>
        {subtitle && (
          <span className="text-xs font-medium text-earth sm:text-sm">
            {subtitle}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-2.5">
        {products.map((product) => (
          <ProductRow
            key={product.id}
            product={product}
            onQuickAdd={onQuickAdd}
            onOpenModal={onOpenModal}
          />
        ))}
      </div>
    </section>
  );
}