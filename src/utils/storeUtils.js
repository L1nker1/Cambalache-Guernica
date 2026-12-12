export function formatARS(amount) {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) {
    return "A consultar";
  }
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(Number(amount));
}

function parseMinutes(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export function getStoreOpenStatus(schedule, now = new Date()) {
  const currentDay = now.getDay(); // 0..6
  const prevDay = (currentDay + 6) % 7;
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const todaySlot = schedule.find((s) => s.dayIndex === currentDay);
  const yesterdaySlot = schedule.find((s) => s.dayIndex === prevDay);

  // 1. Verificar si seguimos dentro del turno de ayer que cruza medianoche
  if (yesterdaySlot) {
    const yOpen = parseMinutes(yesterdaySlot.open);
    const yClose = parseMinutes(yesterdaySlot.close);
    if (yClose < yOpen && currentMinutes < yClose) {
      return {
        isOpen: true,
        badge: "Abierto ahora",
        detail: `Cierra a las ${yesterdaySlot.close} hs`,
      };
    }
  }

  // 2. Verificar turno de hoy
  if (todaySlot) {
    const tOpen = parseMinutes(todaySlot.open);
    const tClose = parseMinutes(todaySlot.close);

    if (tClose < tOpen) {
      // Cruza medianoche
      if (currentMinutes >= tOpen) {
        return {
          isOpen: true,
          badge: "Abierto ahora",
          detail: `Cierra a las ${todaySlot.close} hs`,
        };
      }
      if (currentMinutes < tOpen) {
        return {
          isOpen: false,
          badge: "Cerrado ahora",
          detail: `Abre hoy a las ${todaySlot.open} hs`,
        };
      }
    } else if (currentMinutes >= tOpen && currentMinutes < tClose) {
      return {
        isOpen: true,
        badge: "Abierto ahora",
        detail: `Cierra a las ${todaySlot.close} hs`,
      };
    } else if (currentMinutes < tOpen) {
      return {
        isOpen: false,
        badge: "Cerrado ahora",
        detail: `Abre hoy a las ${todaySlot.open} hs`,
      };
    }
  }

  // 3. Buscar próxima apertura
  for (let offset = 1; offset <= 7; offset++) {
    const nextDay = (currentDay + offset) % 7;
    const slot = schedule.find((s) => s.dayIndex === nextDay);
    if (slot) {
      const dayText = offset === 1 ? "mañana" : `el ${slot.label.toLowerCase()}`;
      return {
        isOpen: false,
        badge: "Cerrado ahora",
        detail: `Abre ${dayText} a las ${slot.open} hs`,
      };
    }
  }

  return { isOpen: false, badge: "Consultar horario", detail: "" };
}

// Horarios de delivery efectivos por día (intersección con el horario del local)
export function getDeliveryWindowsForSlot(slot, deliveryWindows) {
  if (!slot || !deliveryWindows?.length) return [];
  const slotOpen = parseMinutes(slot.open);
  const rawClose = parseMinutes(slot.close);
  const slotClose = rawClose < slotOpen ? rawClose + 24 * 60 : rawClose;
  const fmt = (mins) => {
    const h = Math.floor(mins / 60) % 24;
    const m = mins % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  };
  const result = [];
  for (const w of deliveryWindows) {
    const wOpen = parseMinutes(w.open);
    const rawWClose = parseMinutes(w.close);
    const wClose = rawWClose < wOpen ? rawWClose + 24 * 60 : rawWClose;
    const start = Math.max(slotOpen, wOpen);
    const end = Math.min(slotClose, wClose);
    if (start < end) result.push(`${fmt(start)} a ${fmt(end)}`);
  }
  return result;
}

// Delivery: intersección de las ventanas fijas con el horario del local
export function getDeliveryOpenStatus(schedule, deliveryWindows, now = new Date()) {
  const storeStatus = getStoreOpenStatus(schedule, now);
  if (!storeStatus.isOpen) {
    return { isOpen: false, badge: storeStatus.badge, detail: storeStatus.detail };
  }

  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  for (const w of deliveryWindows) {
    const wOpen = parseMinutes(w.open);
    const wClose = parseMinutes(w.close);
    const inWindow =
      wClose < wOpen
        ? currentMinutes >= wOpen || currentMinutes < wClose
        : currentMinutes >= wOpen && currentMinutes < wClose;
    if (inWindow) {
      return { isOpen: true, badge: "Delivery abierto", detail: `Cierra a las ${w.close} hs` };
    }
  }

  // Local abierto pero fuera de ventana de delivery — próxima apertura
  const upcoming = deliveryWindows
    .map((w) => ({ ...w, openMin: parseMinutes(w.open) }))
    .filter((w) => w.openMin > currentMinutes)
    .sort((a, b) => a.openMin - b.openMin);
  const next = upcoming[0] ?? [...deliveryWindows].sort((a, b) => parseMinutes(a.open) - parseMinutes(b.open))[0];

  const nextTime = next.open.replace(/:00$/, "");
  return {
    isOpen: false,
    badge: `Delivery a partir de las ${nextTime}`,
    detail: `Delivery abre a las ${next.open} hs`,
  };
}