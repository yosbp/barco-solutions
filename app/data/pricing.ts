/**
 * BORRADOR DE PRECIOS — Estos montos son una propuesta armada con los precios
 * que publican las agencias venezolanas (diciembre de 2026), no tus números.
 * Cámbialos por los reales antes de publicar: son las únicas cifras del sitio
 * que no salen de un proyecto entregado.
 *
 * Se guardan como texto porque aparecen dentro de frases y con separador de
 * millares: "1.200", no "1200".
 */
export const priceFrom = {
  /** Lo más simple que vendemos: una landing de una página. */
  landing: "250",
  /** Sitio corporativo, desde. */
  site: "500",
  /** Sitio corporativo, hasta. */
  siteMax: "1.200",
  /** Tienda online, desde. */
  store: "900",
  /** Tienda online, hasta. */
  storeMax: "2.200",
  /** Automatización de un proceso, implementación. */
  automation: "400",
  /** Mantenimiento mensual de un automatizado. */
  maintenance: "60",
} as const;
