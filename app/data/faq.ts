import { priceFrom } from "~/data/pricing";

export interface Faq {
  question: string;
  answer: string;
}

/**
 * Los rangos en USD salen de `app/data/pricing.ts`, que es el único lugar
 * donde hay que tocarlos: ese archivo está marcado como borrador.
 */
export const faq: Faq[] = [
  {
    question: "¿Cuánto cuesta una página web?",
    answer: `Una landing arranca en USD ${priceFrom.landing} y un sitio corporativo va entre USD ${priceFrom.site} y ${priceFrom.siteMax}. El precio se cierra por alcance, antes de empezar.`,
  },
  {
    question: "¿Y una tienda o una automatización?",
    answer: `Tienda online: entre USD ${priceFrom.store} y ${priceFrom.storeMax}. Automatización de un proceso: desde USD ${priceFrom.automation}, más mantenimiento mensual desde USD ${priceFrom.maintenance}.`,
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
