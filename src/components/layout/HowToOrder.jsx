import { ShoppingCart, MapPin, Send } from "lucide-react";

const STEPS = [
  {
    icon: ShoppingCart,
    label: "Paso 1",
    title: "Agregá tus productos",
    desc: "Explorá el menú y sumá lo que quieras al carrito.",
  },
  {
    icon: MapPin,
    label: "Paso 2",
    title: "Elegí y completá",
    desc: "Delivery o retirar por el local, tu nombre, dirección y forma de pago.",
  },
  {
    icon: Send,
    label: "Paso 3",
    title: "Enviá por WhatsApp",
    desc: "El mensaje ya viene armado. Es importante que lo envíes para que podamos comenzar tu pedido.",
  },
];

export function HowToOrder() {
  return (
    <div className="mt-4">
      <h2 className="mb-3 text-sm font-bold text-ink-secondary">¿Cómo pedir?</h2>
    <div className="grid grid-cols-3 gap-2 sm:gap-3">
      {STEPS.map((step, i) => (
        <div
          key={i}
          className="flex flex-col gap-2.5 rounded-xl border border-border-subtle bg-surface p-3 sm:p-4"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft">
            <step.icon size={15} className="text-brand" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-earth">
              {step.label}
            </span>
            <p className="m-0 mt-0.5 text-xs font-bold leading-tight text-ink sm:text-sm">
              {step.title}
            </p>
            <p className="m-0 mt-1 text-[11px] leading-snug text-ink-secondary sm:text-xs">
              {step.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
    </div>
  );
}
