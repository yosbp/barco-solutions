export interface Faq {
  question: string;
  answer: string;
}

/**
 * BORRADOR DE PRECIOS — Los rangos en USD de las dos primeras respuestas son
 * una propuesta armada con los precios que publican las agencias venezolanas
 * (diciembre de 2026), no tus números. Cámbialos por los reales antes de
 * publicar: son las únicas cifras del sitio que no salen de un proyecto
 * entregado.
 */
export const faq: Faq[] = [
  {
    question: "¿Cuánto cuesta una página web?",
    answer:
      "Una landing arranca en USD 250 y un sitio corporativo va entre USD 500 y 1.200. El precio se cierra por alcance, antes de empezar.",
  },
  {
    question: "¿Y una tienda o una automatización?",
    answer:
      "Tienda online: entre USD 900 y 2.200. Automatización de un proceso: desde USD 400, más mantenimiento mensual desde USD 60.",
  },
  {
    question: "¿Cuánto tarda un proyecto?",
    answer: "Sitio corporativo: 3 a 6 semanas. Tienda: 6 a 10.",
  },
  {
    question: "¿WordPress o desarrollo a medida?",
    answer:
      "WordPress cuando tu equipo va a editar el contenido; código a medida cuando el proyecto pide rendimiento, integraciones o un sistema propio.",
  },
  {
    question: "¿Qué pasa si quiero cambiar de proveedor?",
    answer:
      "Entregamos repositorio, cuentas, dominio y documentación a tu nombre. Puedes irte con otro proveedor cuando quieras.",
  },
  {
    question: "¿Trabajan fuera de Caracas?",
    answer: "Sí, a toda Venezuela y al exterior, con entregas parciales.",
  },
];
