// ============================================================================
// CONFIGURACIÓN PRINCIPAL DEL LOCAL (Fácil de editar o clonar a otro local)
// ============================================================================

export const WHATSAPP_NUMBER = "5491150003411";

export const STORE_CONFIG = {
  id: "cambalache-guernica",
  name: "Cambalache Restó & Café",
  branch: "Guernica",
  tagline: "Pizzería • Restó • Cafetería • Sin TACC",
  address: "Av. Crisólogo Larralde 54, B1862AAA Guernica, Provincia de Buenos Aires",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Av.+Crisologo+Larralde+54,+B1862AAA+Guernica,+Provincia+de+Buenos+Aires",
  instagramUrl: "https://www.instagram.com/cambalache.resto.cafe/",
  whatsappNumber: WHATSAPP_NUMBER,

  // Assets visuales (ubicados en /public/assets/)
  logoUrl: "/logo%20color%20orginal.jpg",
  splashGifUrl: "/assets/cambalache3.gif",

  // Configuración de pantalla de bienvenida (GIF + fade-out)
  splash: {
    enabled: true,
    durationMs: 2800, // Ajustar según duración real de tu GIF
    fadeOutMs: 500,
    oncePerSession: true,
  },

  // Google Sheets (dejar vacío "" para usar el catálogo local de respaldo)
  // Tip: Publicar hoja como CSV -> Archivo > Compartir > Publicar en la web > CSV
  googleSheets: {
    productsCsvUrl: "",
    //pricesCsvUrl: "https://docs.google.com/spreadsheets/d/1AEGAB7lA4dQSxaVbFmg5Ltrf3rpeDJe4/export?format=csv",
    pricesCsvUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ8XtSYDQ-pCiW92ZQVaTd9zMLkHY3m3fVYIMN3OjhIiGAL_SoL6WIoUEYq51bs2vTQpDb00iLFoaDH/pub?gid=828830918&single=true&output=csv",
    optionsCsvUrl: "",
    cacheTtlMinutes: 10,
  },

  // Ventanas de delivery (se intersectan con el horario del local cada día)
  deliveryWindows: [
    { open: "11:00", close: "15:00" },
    { open: "19:00", close: "01:00" },
  ],

  // Horarios por día (0 = Domingo ... 6 = Sábado)
  // Nota: closeHour < openHour indica cierre después de medianoche (ej. 01:00 AM)
  schedule: [
    { dayIndex: 1, label: "Lunes", open: "17:00", close: "01:00" },
    { dayIndex: 2, label: "Martes", open: "10:00", close: "01:00" },
    { dayIndex: 3, label: "Miércoles", open: "10:00", close: "01:00" },
    { dayIndex: 4, label: "Jueves", open: "10:00", close: "01:00" },
    { dayIndex: 5, label: "Viernes", open: "22:00", close: "01:00" },
    { dayIndex: 6, label: "Sábado", open: "10:00", close: "01:00" },
    { dayIndex: 0, label: "Domingo", open: "17:00", close: "01:00" },
  ],

  // Opciones de catálogo y pagos (preparado para escalar)
  features: {
    showAllTab: true, // Pestaña "Todo" además de navegar categoría por categoría
    enableEmpanadaDocena: true,
    empanadaDocenaPrice: 40000,
    paymentMode: "whatsapp-note", // Hoy: informa MP o Efectivo por WhatsApp. Futuro: "mercadopago-checkout"
    paymentMethods: [
      { id: "efectivo", label: "Efectivo", description: "Pagás al recibir o retirar" },
      { id: "mercadopago", label: "MercadoPago", description: "Transferencia / QR (se coordina por WhatsApp)" },
    ],
  },
};