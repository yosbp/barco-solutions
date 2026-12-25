interface SeoOptions {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
}

export function useSeo(options: SeoOptions) {
  const config = useRuntimeConfig();
  const route = useRoute();

  const url = `${config.public.siteUrl}${options.path ?? route.path}`;
  const image = options.image ?? `${config.public.siteUrl}/img/og-image.png`;

  useSeoMeta({
    title: options.title,
    description: options.description,
    ogTitle: options.title,
    ogDescription: options.description,
    ogUrl: url,
    ogType: options.type ?? "website",
    ogImage: image,
    // Las dimensiones de la imagen: sin ellas, las plataformas sociales
    // pueden no mostrarla.
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ...(options.publishedTime
      ? { articlePublishedTime: options.publishedTime }
      : {}),
  });

  useHead({
    link: [
      {
        // La `key` hace que unhead deduplique esta etiqueta contra la que
        // escribe `nuxt-seo-utils`, en vez de imprimir dos.
        key: "canonical",
        rel: "canonical",
        href: url,
      },
    ],
  });

  return { url, image };
}

/**
 * Datos estructurados de la página.
 *
 * Delega en `nuxt-schema-org`, que es quien sabe escribirlos en el formato
 * que Google y los buscadores de IA leen.
 */
type SchemaOrgInput = Parameters<typeof useSchemaOrg>[0];

export function useJsonLd(data: Record<string, unknown>) {
  useSchemaOrg([data] as SchemaOrgInput);
}
