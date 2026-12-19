import { useEffect, useState } from "react";
import {
  X,
  Minus,
  Plus,
  Trash2,
  Truck,
  Store,
  Wallet,
  CreditCard,
  Send,
  MessageCircle,
} from "lucide-react";
import { STORE_CONFIG } from "../../config/store.config";
import { executeCheckout } from "../../services/payment/paymentStrategy";
import { fetchNextOrderId } from "../../services/whatsappOrder";
import { formatARS } from "../../utils/storeUtils";

const ADDR_KEY = `cambalache_addr_${STORE_CONFIG.id}`;
function loadSavedAddress() {
  try { return JSON.parse(localStorage.getItem(ADDR_KEY)) || {}; } catch { return {}; }
}
function saveAddress(data) {
  try { localStorage.setItem(ADDR_KEY, JSON.stringify(data)); } catch {}
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  subtotal,
  hasConsultItems,
  onUpdateQty,
  onUpdateNote,
  onRemoveItem,
  onClearCart,
  onRestoreCart,
}) {
  const [deliveryType, setDeliveryType] = useState("delivery"); // "delivery" | "pickup"
  const [neighborhood, setNeighborhood] = useState(() => loadSavedAddress().neighborhood || "");
  const [streetAddress, setStreetAddress] = useState(() => loadSavedAddress().streetAddress || "");
  const [betweenStreets, setBetweenStreets] = useState(() => loadSavedAddress().betweenStreets || "");
  const [references, setReferences] = useState(() => loadSavedAddress().references || "");
  const [customerName, setCustomerName] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("mercadopago"); // "mercadopago" | "efectivo"
  const [cashAmount, setCashAmount] = useState("");
  const [formError, setFormError] = useState("");
  const [pendingRestoreItems, setPendingRestoreItems] = useState(null);
  const [confirmedOrderCode, setConfirmedOrderCode] = useState(null);
  const [confirmedWhatsappUrl, setConfirmedWhatsappUrl] = useState(null);
  const [cashMode, setCashMode] = useState("exact"); // "exact" | "custom"
  const [copiedField, setCopiedField] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCopy = (field, text) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2000);
  };

  useEffect(() => {
    if (!pendingRestoreItems) return undefined;

    const timeoutId = window.setTimeout(() => {
      setPendingRestoreItems(null);
    }, 60_000);

    return () => window.clearTimeout(timeoutId);
  }, [pendingRestoreItems]);

  if (!isOpen) return null;

  const parsedCash =
    cashMode === "custom"
      ? (() => { const d = cashAmount.replace(/\D/g, ""); return d ? parseInt(d, 10) : null; })()
      : null;
  const cashTooLow = parsedCash !== null && subtotal > 0 && parsedCash < subtotal;

  const checkoutCashAmount =
    paymentMethod === "efectivo"
      ? cashMode === "exact" ? "Pago justo" : cashAmount
      : "";

  const paymentMethods = STORE_CONFIG.features?.paymentMethods || [
    { id: "mercadopago", label: "MercadoPago", description: "Transferencia / QR por WhatsApp" },
    { id: "efectivo", label: "Efectivo", description: "Pagás al recibir o retirar" },
  ];

  const handleConfirmOrder = async (e) => {
    e.preventDefault();
    setFormError("");

    if (items.length === 0) {
      setFormError("Tu pedido está vacío.");
      return;
    }

    if (!customerName.trim()) {
      setFormError("Ingresá el nombre de quien retira o recibe el pedido.");
      return;
    }

    if (
      deliveryType === "delivery" &&
      (!neighborhood.trim() || !streetAddress.trim())
    ) {
      setFormError("Ingresá tu barrio y tu calle y altura para el envío.");
      return;
    }

    setIsSubmitting(true);
    try {
      const orderCode = await fetchNextOrderId();

      const result = executeCheckout({
        items,
        subtotal,
        hasConsultItems,
        deliveryType,
        neighborhood,
        streetAddress,
        betweenStreets,
        references,
        paymentMethod,
        cashAmount: checkoutCashAmount,
        customerName,
        orderCode,
      });

      if (result.ok && result.whatsappUrl) {
        saveAddress({ neighborhood, streetAddress, betweenStreets, references });
        setPendingRestoreItems(items);
        window.open(result.whatsappUrl, "_blank", "noopener,noreferrer");
        onClearCart();
        setConfirmedOrderCode(orderCode);
        setConfirmedWhatsappUrl(result.whatsappUrl);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-40 flex justify-end bg-black/50"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Tu pedido"
    >
      <form
        onSubmit={handleConfirmOrder}
        onClick={(e) => e.stopPropagation()}
        className="relative flex h-full w-full max-w-md flex-col bg-surface shadow-2xl"
      >
        {/* Pantalla de confirmación de pedido enviado */}
        {confirmedOrderCode && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-5 bg-surface px-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
              <MessageCircle size={32} className="text-emerald-700" />
            </div>
            <div className="space-y-1">
              <h2 className="m-0 text-xl font-extrabold text-ink">¡Ya casi está!</h2>
              <p className="m-0 text-sm text-ink-secondary">
                Abrimos WhatsApp con tu pedido listo para enviar.
              </p>
            </div>
            <div className="w-full rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-left">
              <p className="m-0 text-sm font-bold text-amber-900">
                Enviá el mensaje para completar tu pedido.
              </p>
              <p className="m-0 mt-1 text-xs text-amber-800">
                Si cerraste WhatsApp sin enviarlo, usá el botón de abajo.
              </p>
            </div>
            <div className="rounded-xl border border-border-subtle bg-surface-alt px-6 py-3">
              <p className="m-0 text-[11px] font-bold uppercase tracking-widest text-ink-secondary">
                Número de pedido
              </p>
              <p className="m-0 text-2xl font-extrabold text-brand">
                #{confirmedOrderCode}
              </p>
            </div>
            <div className="flex w-full flex-col gap-2">
              <button
                type="button"
                onClick={() => window.open(confirmedWhatsappUrl, "_blank", "noopener,noreferrer")}
                className="cursor-pointer rounded-full bg-emerald-600 px-6 py-3 text-sm font-extrabold text-white hover:bg-emerald-700"
              >
                Abrir WhatsApp
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmedOrderCode(null);
                  setConfirmedWhatsappUrl(null);
                  onClose();
                }}
                className="cursor-pointer rounded-full border border-border-subtle px-6 py-2.5 text-sm font-semibold text-ink-secondary hover:bg-surface-alt"
              >
                Ya lo envié — Cerrar
              </button>
            </div>
          </div>
        )}

        {/* Cabecera */}
        <div className="flex items-center justify-between border-b border-border-subtle bg-surface-alt/70 px-5 py-4">
          <div>
            <h2 className="m-0 text-lg font-extrabold text-ink">Tu pedido</h2>
            <p className="m-0 text-xs text-ink-secondary">
              {STORE_CONFIG.name}{STORE_CONFIG.branch ? ` — ${STORE_CONFIG.branch}` : ""}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="cursor-pointer rounded-full px-2.5 py-1 text-xs font-semibold text-ink-secondary hover:bg-earth-soft hover:text-ink"
              >
                Vaciar
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar pedido"
              className="cursor-pointer rounded-full p-1.5 text-ink-secondary hover:bg-earth-soft hover:text-ink"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Contenido scrollable */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
          {pendingRestoreItems && (
            <div className="rounded-xl border border-brand/30 bg-brand-soft p-3 text-center">
              <p className="m-0 text-sm font-semibold text-ink">
                Si WhatsApp no se abrió, podés recuperar tu pedido.
              </p>
              <button
                type="button"
                onClick={() => {
                  onRestoreCart(pendingRestoreItems);
                  setPendingRestoreItems(null);
                }}
                className="mt-2 cursor-pointer rounded-full bg-brand px-4 py-2 text-xs font-bold text-white hover:bg-brand-hover"
              >
                Recuperar pedido
              </button>
            </div>
          )}

          {items.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border-strong bg-page/50 p-8 text-center">
              <p className="m-0 text-sm font-semibold text-ink-secondary">
                Todavía no agregaste productos al pedido.
              </p>
            </div>
          ) : (
            <>
              {/* Lista de ítems */}
              <div className="space-y-3">
                {items.map((item) => {
                  const linePrice = item.consultPrice
                    ? "A consultar"
                    : formatARS(Number(item.unitPrice) * item.quantity);

                  return (
                    <div
                      key={item.uid}
                      className="rounded-xl border border-border-subtle bg-page/40 p-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-sm font-bold text-ink">
                            {item.quantity}x {item.name}
                          </div>
                          <div className="text-xs font-extrabold text-brand">
                            {linePrice}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.uid)}
                          aria-label={`Eliminar ${item.name}`}
                          className="cursor-pointer rounded-full p-1 text-ink-muted hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      {item.selectedOptions?.length > 0 && (
                        <ul className="mt-1.5 space-y-0.5 pl-4 text-xs text-ink-secondary list-disc">
                          {item.selectedOptions.map((opt, idx) => (
                            <li key={`${opt.label}-${idx}`}>
                              {opt.label}
                              {opt.qty > 1 ? ` (x${opt.qty})` : ""}
                            </li>
                          ))}
                        </ul>
                      )}

                      {item.flavors && (
                        <div className="mt-1.5 text-xs text-ink-secondary">
                          {item.flavors.mode === "double" && item.flavors.pair
                            ? `Gustos: ${item.flavors.pair.join(" / ")}`
                            : item.flavors.breakdown
                            ? `Gustos: ${item.flavors.breakdown
                                .map((g) => `${g.qty} ${g.flavor}`)
                                .join(", ")}`
                            : null}
                          {item.flavors.cooking && (
                            <span className="ml-2 font-semibold">
                              · {item.flavors.cooking === "frita" ? "Frita" : "Horneada"}
                            </span>
                          )}
                        </div>
                      )}

                      <input
                        type="text"
                        value={item.note || ""}
                        onChange={(e) => onUpdateNote(item.uid, e.target.value)}
                        placeholder="Nota del ítem (opcional)..."
                        className="mt-2 w-full rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs text-ink outline-none focus:border-brand"
                      />

                      <div className="mt-2.5 flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.uid, -1)}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-surface text-ink"
                          aria-label="Restar"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="w-5 text-center text-xs font-bold text-ink">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.uid, 1)}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-brand text-white"
                          aria-label="Sumar"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Datos de entrega */}
              <div className="space-y-3 border-t border-border-subtle pt-4">
                <h3 className="m-0 text-sm font-bold text-ink">Entrega</h3>

                {/* A nombre de quién */}
                <div className="space-y-1">
                  <label
                    htmlFor="customer-name"
                    className="block text-xs font-bold text-ink"
                  >
                    ¿A nombre de quién? (obligatorio) *
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (formError) setFormError("");
                    }}
                    placeholder="Tu nombre"
                    className="w-full rounded-xl border border-border-subtle bg-page/50 px-3 py-2 text-sm text-ink outline-none focus:border-brand"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setDeliveryType("delivery");
                      setFormError("");
                    }}
                    className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition sm:text-sm ${
                      deliveryType === "delivery"
                        ? "border-brand bg-brand-soft text-brand"
                        : "border-border-subtle bg-surface text-ink-secondary hover:border-earth"
                    }`}
                  >
                    <Truck size={16} />
                    <span>Envío</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setDeliveryType("pickup");
                      setFormError("");
                    }}
                    className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition sm:text-sm ${
                      deliveryType === "pickup"
                        ? "border-brand bg-brand-soft text-brand"
                        : "border-border-subtle bg-surface text-ink-secondary hover:border-earth"
                    }`}
                  >
                    <Store size={16} />
                    <span>Retiro por el local</span>
                  </button>
                </div>

                {deliveryType === "delivery" && (
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label
                        htmlFor="delivery-neighborhood"
                        className="block text-xs font-bold text-ink"
                      >
                        Barrio (obligatorio) *
                      </label>
                      <input
                        id="delivery-neighborhood"
                        type="text"
                        required
                        value={neighborhood}
                        onChange={(e) => {
                          setNeighborhood(e.target.value);
                          if (formError) setFormError("");
                        }}
                        placeholder="San Martín"
                        className="w-full rounded-xl border border-border-subtle bg-page/50 px-3 py-2 text-sm text-ink outline-none focus:border-brand"
                      />
                    </div>
                    <div className="space-y-1">
                      <label
                        htmlFor="delivery-street-address"
                        className="block text-xs font-bold text-ink"
                      >
                        Calle y altura (obligatorio) *
                      </label>
                      <input
                        id="delivery-street-address"
                        type="text"
                        required
                        value={streetAddress}
                        onChange={(e) => {
                          setStreetAddress(e.target.value);
                          if (formError) setFormError("");
                        }}
                        placeholder="Ej: Av. Eva Perón 1234 o S/N"
                        className="w-full rounded-xl border border-border-subtle bg-page/50 px-3 py-2 text-sm text-ink outline-none focus:border-brand"
                      />
                    </div>
                    <div className="space-y-1">
                      <label
                        htmlFor="delivery-between-streets"
                        className="block text-xs font-bold text-ink"
                      >
                        Entre calles <span className="font-normal text-ink-muted">(opcional)</span>
                      </label>
                      <input
                        id="delivery-between-streets"
                        type="text"
                        value={betweenStreets}
                        onChange={(e) => setBetweenStreets(e.target.value)}
                        placeholder="Ej: Entre Sarmiento y Belgrano"
                        className="w-full rounded-xl border border-border-subtle bg-page/50 px-3 py-2 text-sm text-ink outline-none focus:border-brand"
                      />
                    </div>
                    <div className="space-y-1">
                      <label
                        htmlFor="delivery-references"
                        className="block text-xs font-bold text-ink"
                      >
                        Depto / Casa / Referencias <span className="font-normal text-ink-muted">(opcional)</span>
                      </label>
                      <input
                        id="delivery-references"
                        type="text"
                        value={references}
                        onChange={(e) => setReferences(e.target.value)}
                        placeholder="Ej: Casa al fondo, portón negro, 2° B"
                        className="w-full rounded-xl border border-border-subtle bg-page/50 px-3 py-2 text-sm text-ink outline-none focus:border-brand"
                      />
                    </div>
                  </div>
                )}

              </div>

              {/* Forma de pago */}
              <div className="space-y-2.5 border-t border-border-subtle pt-4">
                <h3 className="m-0 text-sm font-bold text-ink">Forma de pago</h3>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {paymentMethods.map((method) => {
                    const active = paymentMethod === method.id;
                    const Icon = method.id === "mercadopago" ? CreditCard : Wallet;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        className={`flex cursor-pointer flex-col items-start rounded-xl border p-3 text-left transition ${
                          active
                            ? "border-brand bg-brand-soft"
                            : "border-border-subtle bg-surface hover:border-earth"
                        }`}
                      >
                        <div className="flex items-center gap-2 text-sm font-bold text-ink">
                          <Icon size={16} className={active ? "text-brand" : "text-earth"} />
                          <span>{method.label}</span>
                        </div>
                        <span className="mt-1 text-[11px] leading-snug text-ink-secondary">
                          {method.description}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {paymentMethod === "mercadopago" && (
                  <div className="rounded-xl border border-border-strong bg-page/70 p-4 space-y-3">
                    <p className="m-0 text-[11px] font-extrabold uppercase tracking-widest text-ink-secondary">
                      Datos para transferir
                    </p>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-ink-secondary">Titular</span>
                        <span className="font-semibold text-ink">Raul Oscar Sgangone</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-ink-secondary">Billetera</span>
                        <span className="font-semibold text-ink">Mercado Pago</span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <span className="text-xs text-ink-secondary">Alias</span>
                          <span className="ml-2 font-mono font-bold text-ink">cambalacheguernicamp</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy("alias", "cambalacheguernicamp")}
                          className={`shrink-0 cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-bold transition ${
                            copiedField === "alias"
                              ? "border-emerald-400 bg-emerald-50 text-emerald-700"
                              : "border-brand bg-brand-soft text-brand hover:bg-brand hover:text-white"
                          }`}
                        >
                          {copiedField === "alias" ? "¡Copiado!" : "Copiar Alias"}
                        </button>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0 overflow-hidden">
                          <span className="text-xs text-ink-secondary">CVU</span>
                          <span className="ml-2 break-all font-mono text-xs text-ink">
                            0000003100073828643043
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy("cvu", "0000003100073828643043")}
                          className={`shrink-0 cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-bold transition ${
                            copiedField === "cvu"
                              ? "border-emerald-400 bg-emerald-50 text-emerald-700"
                              : "border-border-strong bg-surface text-ink-secondary hover:border-brand hover:text-brand"
                          }`}
                        >
                          {copiedField === "cvu" ? "¡Copiado!" : "Copiar CVU"}
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-ink-secondary">CUIT/CUIL</span>
                        <span className="font-semibold text-ink">20-30306363-4</span>
                      </div>
                    </div>

                    <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs text-amber-900">
                      <span className="font-extrabold">⚠️ Importante:</span>{" "}
                      Te pido me envíes el comprobante completo donde se vea el número de operación y a nombre de quién está la cuenta para poder pasar el pedido a cocina.
                    </div>
                  </div>
                )}

                {paymentMethod === "efectivo" && (
                  <div className="space-y-2.5 pt-1">
                    <p className="text-xs font-bold text-ink">¿Cómo abonás?</p>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setCashMode("exact")}
                        className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border p-3 text-center transition ${
                          cashMode === "exact"
                            ? "border-brand bg-brand-soft text-brand"
                            : "border-border-subtle bg-surface text-ink-secondary hover:border-earth"
                        }`}
                      >
                        <span className="text-lg">💵</span>
                        <span className="mt-1 text-xs font-bold">Pago justo</span>
                        <span className="text-[11px] leading-tight text-ink-muted">Sin vuelto</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setCashMode("custom")}
                        className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border p-3 text-center transition ${
                          cashMode === "custom"
                            ? "border-brand bg-brand-soft text-brand"
                            : "border-border-subtle bg-surface text-ink-secondary hover:border-earth"
                        }`}
                      >
                        <span className="text-lg">💬</span>
                        <span className="mt-1 text-xs font-bold">Ingresar monto</span>
                        <span className="text-[11px] leading-tight text-ink-muted">Necesito vuelto</span>
                      </button>
                    </div>

                    {cashMode === "custom" && (
                      <div className="space-y-1.5">
                        <label htmlFor="cash-amount" className="block text-xs font-bold text-ink">
                          ¿Con cuánto abonás?
                        </label>
                        <input
                          id="cash-amount"
                          type="text"
                          inputMode="numeric"
                          value={cashAmount}
                          onChange={(e) => setCashAmount(e.target.value)}
                          placeholder="Ej: 10000"
                          className={`w-full rounded-xl border bg-page/50 px-3 py-2 text-sm text-ink outline-none ${
                            cashTooLow
                              ? "border-amber-400 focus:border-amber-500"
                              : "border-border-subtle focus:border-brand"
                          }`}
                        />
                        {cashTooLow && (
                          <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                            ⚠️ El monto ingresado es menor al total del pedido ({formatARS(subtotal)}).
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {formError && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-bold text-red-800">
                  {formError}
                </div>
              )}
            </>
          )}
        </div>

        {/* Pie fijo con total y envío a WhatsApp */}
        {items.length > 0 && (
          <div className="space-y-3 border-t border-border-subtle bg-surface px-5 py-4">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-ink-secondary">Total</span>
              <span className="text-base font-extrabold text-ink">
                {formatARS(subtotal)}
                {hasConsultItems ? " + consultar" : ""}
              </span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-extrabold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send size={16} />
              <span>{isSubmitting ? "Generando pedido..." : "Enviar pedido por WhatsApp"}</span>
            </button>
          </div>
        )}
      </form>
    </div>
  );
}