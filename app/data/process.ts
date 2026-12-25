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
  hint: string;
}

export const stats: Stat[] = [
  {
    value: "100%",
    label: "Código a medida",
    hint: "Sin plantillas compradas ni contenido genérico",
  },
  {
    value: "24 h",
    label: "Respuesta promedio",
    hint: "Te contestamos en un día hábil",
  },
  {
    value: "Caracas",
    label: "Base de operaciones",
    hint: "Atendemos clientes en toda Venezuela",
  },
];

export interface Differentiator {
  title: string;
  description: string;
}

export const differentiators: Differentiator[] = [
  {
    title: "Te hablamos claro",
    description:
      "El técnico explicado en español de negocio, con presupuesto cerrado y plazos que cumplimos.",
  },
  {
    title: "Velocidad primero",
    description:
      "Cada sitio se optimiza para Core Web Vitals desde el primer día, no al final.",
  },
  {
    title: "El código es tuyo",
    description:
      "Entregamos cuentas, repositorio y documentación. Puedes cambiar de proveedor.",
  },
  {
    title: "Soporte en Venezuela",
    description:
      "Atendemos por WhatsApp en horario laboral, sin translators ni tickets perdidos.",
  },
];
