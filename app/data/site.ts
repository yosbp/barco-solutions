export const site = {
  name: "Barco Soluciones IT",
  legalName: "Barco Soluciones IT",
  tagline: "Webs que traen clientes y sistemas que hacen el trabajo",
  description:
    "Agencia de desarrollo web y automatización en Caracas. Sitios web, tiendas online, automatización de WhatsApp y sistemas a medida para empresas en Venezuela.",
  url: "https://barcosolucionesit.com",
  locale: "es-VE",
  email: "info@barcosolucionesit.com",
  // Número en formato internacional, sin signos, para wa.me / wa.link
  whatsapp: "584241417266",
  phoneDisplay: "+58 424 141 7266",
  location: {
    city: "Caracas",
    region: "Distrito Capital",
    country: "Venezuela",
  },
  hours: "Lunes a viernes, 9:00 – 18:00 (GMT-4)",
  // TODO: reemplazar con las URLs reales de tus perfiles sociales.
  // Mientras estén vacías, el pie de página no muestra iconos de redes.
  socials: [] as { label: string; href: string }[],
  paymentMethods: [
    "Pago Móvil",
    "Transferencia bancaria",
    "Zelle",
    "Binance (USDT)",
  ],
} as const;

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.whatsapp}${
    message ? `?text=${encodeURIComponent(message)}` : ""
  }`;

/**
 * El mensaje de la llamada de 20 minutos. Es el mismo en el hero y en
 * /servicios, y es lo que se abre en WhatsApp cuando se pulsa.
 */
export const diagnosticMessage =
  "Hola, quiero una llamada de 20 minutos para saber qué necesito.";

export const navigation = [
  { label: "Inicio", to: "/" },
  { label: "Servicios", to: "/servicios" },
  { label: "Proyectos", to: "/proyectos" },
  { label: "Nosotros", to: "/nosotros" },
  { label: "Contacto", to: "/contacto" },
] as const;
