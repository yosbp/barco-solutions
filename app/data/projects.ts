export interface ProjectModule {
  title: string;
  description: string;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  category: "web" | "automation" | "data";
  year: string;
  summary: string;
  image: string;
  imageAlt: string;
  gallery?: string[];
  url?: string;
  /** Cómo se llama el enlace a producción. Por defecto, "Visitar el sitio". */
  liveLabel?: string;
  /**
   * La cifra que prueba la escala del sistema. Sale del producto en
   * producción: son números públicos del panel de Caracas City.
   */
  metric?: string;
  tags: string[];
  challenge: string;
  solution: string;
  impact: string[];
  modules?: ProjectModule[];
}

// TODO: revisar con el cliente los detalles de cada proyecto antes de publicar.
export const projects: Project[] = [
  {
    slug: "senales-caracas-city",
    title: "Señales",
    client: "Caracas City",
    category: "data",
    year: "2026",
    summary:
      "Le dice a un chofer cuándo se vacía un evento.",
    image: "/img/portfolio/senales.webp",
    imageAlt:
      "Landing pública de Señales, el producto de Caracas City: el mensaje diario con la hora de salida, la magnitud del público y la ruta",
    gallery: ["/img/portfolio/senales-calculo.webp"],
    url: "https://caracascity.com/senales",
    liveLabel: "Ver el producto",
    metric: "3.49$ al mes por suscriptor",
    tags: ["Laravel 12", "Postgres", "WhatsApp API", "Nuxt 4", "Workers"],
    challenge:
      "Faltaba el dato que le sirve a un chofer: cuándo se vacía un local. Cada desfasaje entre el catálogo y la tabla terminaba en un brief con la hora equivocada.",
    solution:
      "Lo reescribimos como cálculo: la salida es el inicio más la duración de la categoría, más el margen de tráfico de la zona, más el pico de la hora pico. La magnitud y la confianza salen del aforo y de si el lugar está curado.",
    impact: [
      "El panel de operación, con diez secciones para correr el servicio a diario",
      "El brief diario, escrito a mano y despachado por WhatsApp",
      "La curaduría diaria de lugares: reengancha lo que se perdió y avisa lo que falta",
      "El bot de dos botones y tres comandos, con ventana de 24 horas",
      "Dos puertas públicas: apuntarse y reportar el pago",
      "Laravel 12 y Postgres para la API, Nuxt 4 sobre Workers para el panel",
    ],
    modules: [
      {
        title: "El cálculo de la señal",
        description:
          "Salida = inicio + duración + margen + pico. La duración por categoría, el margen por zona y el pico de la hora de mayor tráfico.",
      },
      {
        title: "El brief del día",
        description:
          "Un mensaje por día, escrito por una persona en el panel. El envío es diferido: se escribe con días de anticipación.",
      },
      {
        title: "El transporte",
        description:
          "WhatsApp con YCloud. Dentro de la ventana de 24 horas es de servicio; fuera, es plantilla verificada con Meta.",
      },
      {
        title: "El bot",
        description:
          "Dos botones y tres comandos. Cada respuesta reabre la ventana de 24 horas, y eso hace que el servicio se pague solo.",
      },
      {
        title: "La curaduría de lugares",
        description:
          "Un trabajo diario: el catálogo se raspa varias veces al día. El comando de las 5:30 reengancha lo perdido y reporta lo que falta.",
      },
      {
        title: "El panel de operación",
        description:
          "Diez secciones para operar el servicio: briefs, interesados, métricas, lugares, cursos y suscriptores. Sin render en el servidor.",
      },
      {
        title: "El sitio y la API",
        description:
          "El catálogo público y el panel comparten la API de Laravel 12 sobre Postgres, con límites por endpoint y CORS cerrado.",
      },
    ],
  },
  {
    slug: "caracas-city",
    title: "Caracas City",
    client: "Caracas City",
    category: "web",
    year: "2024",
    summary:
      "Directorio de eventos de Caracas, con agenda por día.",
    image: "/img/portfolio/caracascity.webp",
    imageAlt:
      "Portada de Caracas City: el titular sobre la crema con las fotos de los eventos en arcos",
    url: "https://caracascity.com",
    metric: "2.716 eventos publicados",
    tags: ["Nuxt", "Tailwind CSS", "SEO técnico", "Cloudflare"],
    challenge:
      "El sitio tenía que verse bien en móvil, cargar rápido pese a conexiones inestables y seguir creciendo en contenido sin depender de un desarrollador para cada cambio.",
    solution:
      "Reconstruimos el sitio sobre Nuxt con prerenderizado de páginas, imágenes optimizadas y un stack de SEO completo (metadatos, datos estructurados, sitemap y robots). El contenido viene de una API propia en Laravel sobre Postgres, y el catálogo se raspa varias veces al día.",
    impact: [
      "Sitio publicado en producción con prerenderizado estático",
      "Imágenes servidas en AVIF/WebP con carga diferida",
      "Stack de SEO local con datos estructurados y sitemap",
    ],
  },
  {
    slug: "automatizacion-caracas-city",
    title: "Automatización de procesos",
    client: "Caracas City",
    category: "automation",
    year: "2024",
    summary:
      "El catálogo se actualiza solo y publica en redes.",
    image: "/img/portfolio/automatizacion-instagram.webp",
    imageAlt:
      "Perfil de Instagram de Caracas City con las publicaciones automáticas de la agenda del día",
    url: "https://www.instagram.com/caracascityve/",
    liveLabel: "Ver el perfil",
    metric: "1 publicación diaria, automática",
    tags: ["Automatización", "Instagram API", "Scraping", "Laravel"],
    challenge:
      "El catálogo de eventos se raspa varias veces al día y las publicaciones de redes se armaban a mano, todos los días. Cada publicación era una hora de trabajo y el resultado cambiaba según el día, sin que nadie supiera de dónde salía cada dato.",
    solution:
      "Automatizamos las dos puntas: el scrape del catálogo con deduplicación contra la fuente original y la publicación diaria en Instagram con la plantilla del cliente. Lo que se publica queda registrado, con su fecha y su clave, para poder comparar lo que se ve con lo que había.",
    impact: [
      "Publicación diaria automática con la plantilla del cliente",
      "Scraping con deduplicación verificada contra la fuente de cada evento",
      "Registro de cada publicación para comparar y depurar",
    ],
  },
  {
    slug: "dashboard-analitico",
    title: "Dashboard analítico",
    client: "Caracas City",
    category: "data",
    year: "2024",
    summary:
      "Panel público de métricas: visitas, clics y eventos.",
    image: "/img/portfolio/dashboard.webp",
    imageAlt:
      "Panel público de métricas de Caracas City: eventos, categorías, empresas, visitas y clics",
    url: "https://caracascity.com/caracascity-en-numeros",
    liveLabel: "Ver el panel",
    metric: "146.230 interacciones registradas",
    tags: ["Dashboard", "Postgres", "SQL", "Nuxt"],
    challenge:
      "El tráfico del sitio vivía en una tabla que crece cada día, y el resumen se armaba en PHP: la aplicación se traía todas las filas y las agrupaba en memoria. Con el tiempo, ese cálculo se volvió la parte lenta de la página, y el panel interno repetía el mismo trabajo para cada lectura.",
    solution:
      "Los agregados se calculan en SQL: la base agrupa y solo viajan los resultados, nunca las filas. El dashboard muestra visitas, clics, eventos, categorías y empresas, con la forma del tráfico por día de la semana y por hora.",
    impact: [
      "Cifras del sitio en una sola pantalla, sin traer la tabla entera",
      "Agrupación en SQL en vez de en memoria",
      "Dashboard público y panel interno con la misma fuente",
    ],
  },
];

export const projectCategories = [
  { value: "all", label: "Todos" },
  { value: "web", label: "Sitios web" },
  { value: "automation", label: "Automatización" },
  { value: "data", label: "Sistemas y datos" },
] as const;

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Cómo se llama el enlace a producción de un proyecto. */
export const liveLabelOf = (project: Project) =>
  project.liveLabel ?? "Visitar el sitio";
