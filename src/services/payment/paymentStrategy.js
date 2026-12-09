import { STORE_CONFIG } from "../../config/store.config";
import { buildWhatsappOrderMessage, getWhatsappCheckoutUrl } from "../whatsappOrder";

/**
 * Estrategia de ejecución del checkout.
 * Hoy envía el pedido por WhatsApp aclarando si el pago es por MercadoPago o Efectivo.
 * En el futuro se puede extender con un adaptador de pago online sin modificar la UI.
 */
export function executeCheckout(payload) {
  const mode = STORE_CONFIG.features?.paymentMode || "whatsapp-note";

  if (mode === "whatsapp-note") {
    const message = buildWhatsappOrderMessage(payload);
    const url = getWhatsappCheckoutUrl(message);
    return {
      ok: true,
      mode,
      message,
      whatsappUrl: url,
    };
  }

  // Gancho reservado para futuras integraciones (ej. mercadopago-checkout)
  const fallbackMessage = buildWhatsappOrderMessage(payload);
  return {
    ok: true,
    mode: "whatsapp-note",
    message: fallbackMessage,
    whatsappUrl: getWhatsappCheckoutUrl(fallbackMessage),
  };
}