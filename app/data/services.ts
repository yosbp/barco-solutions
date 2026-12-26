export type ServiceGroup = "crear" | "automatizar" | "sostener";

export interface Service {
  slug: string;
  title: string;
  icon: string;
  /** El grupo de intención al que pertenece. */
  group: ServiceGroup;
  /** Una línea de resultado: la que leen el índice de la home y el de servicios. */
  short: string;
  description: string;
  includes: string[];
  deliverables: string[];
}

/**
 * Los servicios se agrupan por lo que el cliente quiere resolver, no por la
 * tecnología: primero lo que falta, después lo que se repite y por último lo
 * que ya está en pie.
 */
export const serviceGroups: { id: ServiceGroup; label: string; line: string }[] = [
  {
    id: "crear",
    label: "Crear",
    line: "Lo que tu negocio todavía no tiene.",
  },
  {
    id: "automatizar",
    label: "Automatizar",
    line: "Lo que hoy se hace a mano, todos los días.",
  },
  {
    id: "sostener",
    label: "Sostener",
    line: "Lo que ya está publicado y tiene que seguir funcionando.",
  },
];

export const services: Service[] = [
  {
    slug: "desarrollo-web",
    title: "Desarrollo web a medida",
    icon: "code",
    group: "crear",
    short: "El sitio que recibe a tu cliente.",
    description:
      "Diseñamos y programamos sitios web pensados para vender: carga rápida, estructura SEO desde el primer día y un panel de contenidos que tu equipo puede usar sin depender de nosotros.",
    includes: [
      "Diseño UI/UX propio, sin plantillas genéricas",
      "Sitio responsive, optimizado para móviles y SEO técnico",
      "Panel de contenidos y dominio configurados",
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
    group: "crear",
    short: "La tienda que cobra, con inventario al día.",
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
      "Pruebas de compra de principio a fin",
      "Capacitación de 1 hora por video",
      "Soporte 60 días después de publicar",
    ],
  },
  {
    slug: "sistemas-a-medida",
    title: "Sistemas y dashboards",
    icon: "dashboard",
    group: "crear",
    short: "Tus números en una pantalla, sin hojas de cálculo.",
    description:
      "Cuando las hojas de cálculo dejan de dar abasto, construimos el sistema que necesitas: control de clientes, inventario, indicadores y reportes que se actualizan solos. El análisis se calcula en la base de datos, así que el panel responde rápido aunque la tabla crezca.",
    includes: [
      "Arquitectura y modelo de datos",
      "Roles, permisos y multi-usuario",
      "Paneles con indicadores en vivo",
      "Análisis de datos y agregados en la base de datos",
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
    slug: "automatizacion",
    title: "Automatización de procesos",
    icon: "workflow",
    group: "automatizar",
    short: "El trabajo repetitivo, hecho solo.",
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
    slug: "mantenimiento",
    title: "Mantenimiento y soporte",
    icon: "support",
    group: "sostener",
    short: "Hosting, respaldos y soporte.",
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
    group: "sostener",
    short: "Que te encuentren y que cargue rápido.",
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
