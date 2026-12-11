import { STORE_CONFIG } from "../config/store.config";
import { formatARS } from "../utils/storeUtils";

const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwran-BzR3p0ygyYSx9OF75pHu12P-v693_2D0pBR4HxY4N3D4wLVaMyBRMeSZ-jcPA/exec";

/**
 * Obtiene el próximo número de pedido correlativo desde Google Apps Script.
 * Si el fetch falla o supera 5 s, devuelve un ID de respaldo basado en timestamp.
 */
export async function fetchNextOrderId() {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      body: JSON.stringify({ action: "next" }),
      signal: controller.signal,
    });
    const data = await res.json();
    if (data?.ok && data?.orderId) return String(data.orderId);
    return `W-T${String(Date.now()).slice(-4)}`;
  } catch {
    return `W-T${String(Date.now()).slice(-4)}`;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

function formatSingleCartItem(item, index) {
  const lines = [];
  const priceText = item.consultPrice
    ? "A consultar"
    : formatARS(Number(item.unitPrice) * item.quantity);

  lines.push(`${index + 1}. *${item.quantity}x ${item.name}* — ${priceText}`);

  if (Array.isArray(item.selectedOptions) && item.selectedOptions.length > 0) {
    for (const opt of item.selectedOptions) {
      const optQtySuffix = opt.qty && opt.qty > 1 ? ` (x${opt.qty})` : "";
      const deltaText =
        typeof opt.priceDelta === "number" && opt.priceDelta !== 0
          ? ` [${opt.priceDelta > 0 ? `+${formatARS(opt.priceDelta)}` : formatARS(opt.priceDelta)}]`
          : "";
      const prefix =
        opt.groupTitle && opt.groupTitle !== "Estilo de masa"
          ? `${opt.groupTitle}: `
          : "";
      lines.push(`   • ${prefix}${opt.label}${optQtySuffix}${deltaText}`);
    }
  }

  if (item.flavors) {
    if (item.flavors.mode === "double" && Array.isArray(item.flavors.pair)) {
      lines.push(`   • Gustos: ${item.flavors.pair.join(" / ")}`);
    } else if (Array.isArray(item.flavors.breakdown) && item.flavors.breakdown.length > 0) {
      const summary = item.flavors.breakdown
        .map((g) => `${g.qty} ${g.flavor}`)
        .join(", ");
      lines.push(`   • Gustos: ${summary}`);
    }
    if (item.flavors.cooking) {
      lines.push(`   • Cocción: *${item.flavors.cooking === "frita" ? "Frita" : "Horneada"}*`);
    }
  }

  if (item.note) {
    lines.push(`   • Nota: _${item.note}_`);
  }

  return lines.join("\n");
}

export function buildWhatsappOrderMessage({
  items,
  subtotal,
  hasConsultItems,
  deliveryType, // "delivery" | "pickup"
  neighborhood,
  streetAddress,
  betweenStreets,
  references,
  paymentMethod, // "efectivo" | "mercadopago"
  cashAmount,
  customerName,
  orderCode,    // string generado por generateOrderCode() antes de llamar aquí
}) {
  const lines = [];

  const branch = STORE_CONFIG.branch ? ` - ${STORE_CONFIG.branch}` : "";
  lines.push(`*\u{1F310} NUEVO PEDIDO WEB #${orderCode} — ${STORE_CONFIG.name}${branch}*`);
  lines.push("");

  lines.push(`*A nombre de:* ${(customerName || "").trim()}`);

  if (deliveryType === "delivery") {
    lines.push("*Entrega:* Envío a domicilio");
    lines.push(`*Barrio:* ${(neighborhood || "").trim()}`);
    lines.push(`*Dirección:* ${(streetAddress || "").trim()}`);
    if ((betweenStreets || "").trim()) lines.push(`*Entre calles:* ${betweenStreets.trim()}`);
    if ((references || "").trim()) lines.push(`*Referencias:* ${references.trim()}`);
  } else {
    lines.push(`*Entrega:* Retiro en local (${STORE_CONFIG.address})`);
  }

  const paymentLabel =
    paymentMethod === "mercadopago" ? "MercadoPago" : "Efectivo";
  let paymentLine = `*Forma de pago:* ${paymentLabel}`;
  if (paymentMethod === "efectivo" && cashAmount && cashAmount.trim()) {
    paymentLine += ` (abona con ${cashAmount.trim()})`;
  }
  lines.push(paymentLine);

  lines.push("");
  lines.push("*Detalle del pedido:*");
  items.forEach((item, idx) => {
    lines.push(formatSingleCartItem(item, idx));
  });

  lines.push("");
  lines.push(`*Total:* ${formatARS(subtotal)}`);
  if (hasConsultItems) {
    lines.push("_Incluye ítems 'A consultar' sujetos a confirmación por WhatsApp._");
  }

  if (paymentMethod === "mercadopago") {
    lines.push("");
    lines.push("\u{1F4B3} *PAGO POR MERCADO PAGO*");
    lines.push("Alias: `cambalacheguernicamp`");
    lines.push("Titular: Raul Oscar Sgangone");
    lines.push("⚠️ _Te pido me envíes el comprobante completo donde se vea el número de operación y a nombre de quién está la cuenta para poder pasar el pedido a cocina._");
  }

  return lines.join("\n");
}

export function getWhatsappCheckoutUrl(messageText) {
  const cleanNumber = String(STORE_CONFIG.whatsappNumber || "").replace(/\D/g, "");
  return `https://api.whatsapp.com/send?phone=${cleanNumber}&text=${encodeURIComponent(messageText)}`;
}