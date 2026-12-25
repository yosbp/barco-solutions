export interface Service {
  slug: string;
  title: string;
  icon: string;
  /** Una línea para el índice de la home. */
  short: string;
  summary: string;
  description: string;
  includes: string[];
  deliverables: string[];
}

export const services: Service[] = [
  {
    slug: "desarrollo-web",
    title: "Desarrollo web a medida",
    icon: "code",
    short: "Sitios y landings construidos desde cero.",
    summary:
      "Sitios corporativos y landings de alto rendimiento, construidos desde cero y listos para posicionar.",
    description:
      "Diseñamos y programamos sitios web pensados para vender: carga rápida, estructura SEO desde el primer día y un panel de contenidos que tu equipo puede usar sin depender de nosotros.",
    includes: [
      "Diseño UI/UX propio, sin plantillas genéricas",
      "Sitio responsive, optimizado para móviles y SEO técnico",
      "Panel de contenidos y Dominio configurado",
      "Certificado SSL, analítica y Google Search Console",
    ],
    deliverables: [
      "Diseño aprobado en 2 rondas",
      "Sitio en producción y publicado",
      "Documentación de uso y entrega",
      "30 días de garantía tras la entrega",
    ],
  },
  {
    slug: "ecommerce",
    title: "Tiendas online",
    icon: "cart",
    short: "Tiendas con pagos, inventario y envíos.",
    summary:
      "E-commerce con pagos, inventario y envíos, integrados con las pasarelas que se usan en Venezuela.",
    description:
      "Montamos tiendas que venden de verdad: catálogo fácil de actualizar, cupones, control de stock y medios de pago locales, con reportes de pedidos para que sepas qué se está moviendo.",
    includes: [
      "Catálogo, variantes, cupones y combos",
      "Pasarelas de pago locales e internacionales",
      "Gestión de stock y cálculo de envíos",
      "Panel de pedidos y reportes",
    ],
    deliverables: [
      "Carga inicial de productos",
      "Pruebas de compra end-to-end",
      "Capacitación de 1 hora por video",
      "Soporte 60 días post-launch",
    ],
  },
  {
    slug: "automatizacion",
    title: "Automatización de procesos",
    icon: "workflow",
    short: "Tareas repetitivas convertidas en flujos.",
    summary:
      "Tareas repetitivas convertidas en flujos automáticos: menos trabajo manual, menos errores.",
    description:
      "Mapeamos tu operación y automatizamos lo que se repite: reportes, carga de datos, avisos, integraciones entre sistemas y atención por WhatsApp.",
    includes: [
      "Mapeo del proceso actual y propuesta",
      "Automatizaciones de tareas repetitivas",
      "Integraciones entre tus herramientas",
      "Alertas y notificaciones automáticas",
    ],
    deliverables: [
      "Documento del flujo automatizado",
      "Panel de control con métricas",
      "Capacitación del equipo",
      "Acompañamiento durante 30 días",
    ],
  },
  {
    slug: "sistemas-a-medida",
    title: "Sistemas y dashboards",
    icon: "dashboard",
    short: "Paneles con los datos de tu empresa.",
    summary:
      "Paneles internos, intranets y herramientas a medida que se conectan con los datos de tu empresa.",
    description:
      "Cuando las hojas de cálculo dejan de dar abasto, construimos el sistema que necesitas: control de clientes, inventario, indicadores y reportes que se actualizan solos.",
    includes: [
      "Arquitectura y modelo de datos",
      "Roles, permisos y multi-usuario",
      "Paneles con indicadores en vivo",
      "Exportación a Excel y PDF",
    ],
    deliverables: [
      "Entorno de pruebas",
      "Manual de usuario",
      "Despliegue y migración de datos",
      "Garantía de 60 días",
    ],
  },
  {
    slug: "mantenimiento",
    title: "Mantenimiento y soporte",
    icon: "support",
    short: "Hosting, respaldos y soporte.",
    summary:
      "Hosting, actualizaciones, respaldos y monitoreo para que tu web nunca sea el problema.",
    description:
      "Nos quedamos a cargo de la operación: copias de seguridad, actualizaciones, monitoreo, certificados y soporte con tiempos de respuesta claros.",
    includes: [
      "Hosting, dominio y certificados incluidos",
      "Respaldos automáticos y recuperación probada",
      "Monitoreo y alertas de disponibilidad",
      "Actualizaciones de seguridad y dependencias",
    ],
    deliverables: [
      "Reporte mensual de estado",
      "Ventana de mantenimiento acordada",
      "Soporte por WhatsApp en horario laboral",
      "Plan de mantenimiento mensual",
    ],
  },
  {
    slug: "seo-y-rendimiento",
    title: "SEO local y rendimiento",
    icon: "search",
    short: "Velocidad y datos estructurados.",
    summary:
      "Que te encuentren en Caracas y que la web cargue rápido, también con datos móviles.",
    description:
      "Trabajamos la parte técnica y de contenido que más impacta: velocidad real (Core Web Vitals), datos estructurados y perfil de empresa en Google.",
    includes: [
      "Auditoría de Core Web Vitals",
      "Datos estructurados y SEO local",
      "Estrategia de contenido y páginas de servicio",
      "Perfil de empresa en Google y mapas",
    ],
    deliverables: [
      "Informe de auditoría priorizado",
      "Plan de trabajo a 90 días",
      "Medición mensual de posiciones",
      "Reporte de conversiones",
    ],
  },
];

export const serviceCategories = [
  { value: "web", label: "Sitios web" },
  { value: "automation", label: "Automatización" },
  { value: "data", label: "Sistemas y datos" },
] as const;
