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
