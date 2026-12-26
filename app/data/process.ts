export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  duration: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Conversación",
    description:
      "Nos cuentas qué vendes y qué quieres resolver. Con eso definimos alcance, plazos y presupuesto.",
    duration: "1–2 días",
  },
  {
    number: "02",
    title: "Propuesta",
    description:
      "Entregamos una propuesta con lo que se hace, lo que no, los plazos y el precio.",
    duration: "2–3 días",
  },
  {
    number: "03",
    title: "Diseño",
    description:
      "Dos rondas de revisión hasta que refleje lo que quieres decir. Antes de programar, lo ves.",
    duration: "1–2 semanas",
  },
  {
    number: "04",
    title: "Desarrollo",
    description:
      "Entregas parciales: ves la web funcionando cada semana, no solo al final.",
    duration: "2–6 semanas",
  },
  {
    number: "05",
    title: "Entrega y soporte",
    description:
      "Publicamos, transferimos cuentas y documentos, te capacitamos y damos garantía.",
    duration: "30–60 días de garantía",
  },
];

export interface Stat {
  value: string;
  label: string;
}

/**
 * Solo cifras que se pueden comprobar en este mismo sitio: el tiempo de
 * respuesta que prometemos, la garantía que entrega cada servicio y los
 * proyectos que están en producción.
 */
export const stats: Stat[] = [
  { value: "24 h", label: "respuesta promedio" },
  { value: "30–60", label: "días de garantía" },
  { value: "4", label: "proyectos en producción" },
];

export interface Differentiator {
  title: string;
  description: string;
}

export const differentiators: Differentiator[] = [
  {
    title: "Precio cerrado antes de empezar",
    description:
      "Cotizamos por alcance, con el precio y el plazo por escrito. Si el alcance cambia, lo acordamos antes.",
  },
  {
    title: "El código es tuyo",
    description:
      "Entregamos repositorio, cuentas, dominio y documentación. Puedes cambiar de proveedor cuando quieras.",
  },
  {
    title: "Ves el avance cada semana",
    description:
      "Entregas parciales: ves el sistema funcionando cada semana, no solo al final.",
  },
  {
    title: "Soporte sin intermediarios",
    description:
      "Atendemos por WhatsApp en horario laboral, sin intermediarios ni tickets perdidos.",
  },
];
