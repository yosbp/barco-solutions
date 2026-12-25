export interface Faq {
  question: string;
  answer: string;
}

// Las cuatro que más nos preguntan. Las formas de pago viven en el bloque
// de contacto y la garantía, en la ficha de cada servicio.
export const faq: Faq[] = [
  {
    question: "¿Cuánto cuesta una página web?",
    answer: "Depende del alcance. Cotizamos por proyecto, con precio cerrado.",
  },
  {
    question: "¿Cuánto tarda un proyecto?",
    answer: "Sitio corporativo: 3 a 6 semanas. Tienda: 6 a 10.",
  },
  {
    question: "¿WordPress o desarrollo a medida?",
    answer: "WordPress si el equipo edita; código a medida para sistemas internos.",
  },
  {
    question: "¿Trabajan fuera de Caracas?",
    answer: "Sí, a toda Venezuela y al exterior, con entregas parciales.",
  },
];
