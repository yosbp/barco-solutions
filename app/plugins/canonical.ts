/**
 * Canonical URL — red de seguridad.
 *
 * `nuxt-seo-utils` ya escribe un `<link rel="canonical">` en cada ruta, y
 * es la fuente preferida: conoce la URL base, la política de barra final y
 * la lista de query strings que sí pueden ir en la canonical.
 *
 * Este plugin existe porque ese módulo se puede desactivar *en silencio*
 * cuando no cumple la versión de Nuxt, y una canonical que desaparece por
 * un cambio de dependencias solo se nota semanas después en Search Console,
 * como "duplicada, el usuario no ha indicado ninguna versión canónica".
 *
 * El tag se registra con una `key`, así que unhead lo deduplica contra el
 * del módulo en vez de imprimir dos.
 */
export default defineNuxtPlugin({
  name: "barco:canonical",
  // Corre antes que los componentes de la página, para que el valor ya
  // esté puesto cuando cualquier otra cosa lea la head.
  enforce: "pre",
  setup() {
    const route = useRoute();
    const config = useRuntimeConfig();

    const canonical = computed(() => {
      // Una página de error no es un documento propio: la canonical del 404
      // le diría al buscador que es una página real e indexable del sitio.
      if (route.path.includes("/__nuxt_error")) {
        return false;
      }

      const siteUrl = String(config.public.siteUrl || "https://barcosolucionesit.com").replace(
        /\/+$/,
        "",
      );
      const path = route.path.replace(/\/+$/, "") || "/";

      return `${siteUrl}${path.toLowerCase()}`;
    });

    useHead({
      link: [
        {
          key: "canonical",
          rel: "canonical",
          href: canonical,
        },
      ],
    });
  },
});
