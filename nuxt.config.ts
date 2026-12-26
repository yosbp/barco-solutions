import tailwindcss from "@tailwindcss/vite";
import { defineOrganization } from "nuxt-schema-org/schema";

const isProduction = process.env.NODE_ENV === "production";

// La medición solo existe si hay un ID configurado.
const gaId = process.env.NUXT_PUBLIC_GA_ID ?? "";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2026-12-25",
  devtools: { enabled: process.env.NODE_ENV !== "production" },

  experimental: {
    // El payload va dentro del HTML.
    //
    // La extracción escribe el payload en un archivo aparte y el cliente lo
    // pide con `fetch()` al precargar un enlace. En un worker eso significa
    // un render extra de la página entera por cada enlace que entra en
    // pantalla, y el archivo tiene que guardarse en un storage que la
    // instancia tira en cada arranque en frío.
    payloadExtraction: false,
  },

  modules: ["@nuxt/image", "@nuxt/fonts", "@nuxtjs/seo", "nuxt-gtag", "@nuxt/eslint"],

  css: ["~/assets/css/main.css"],

  vite: {
    plugins: [tailwindcss()],
  },

  // Configuración del sitio: la usan el sitemap, los robots, el schema.org
  // y las etiquetas sociales.
  site: {
    url: "https://barcosolucionesit.com",
    name: "Barco Soluciones IT",
    description:
      "Agencia de desarrollo web y automatización en Caracas. Sitios web, tiendas online, automatización de WhatsApp y sistemas a medida para empresas en Venezuela.",
    lang: "es",
    // El stack de SEO lee el idioma de `defaultLocale`, no de `lang`.
    // Sin esto el módulo cae en "en" y escribe `lang="en"` en un sitio en
    // español, y además omite `og:locale`.
    defaultLocale: "es_VE",
    indexable: true,
    trailingSlash: false,
  },

  seo: {
    meta: {
      author: "Yosmar B.",
      applicationName: "Barco Soluciones IT",
      // `description`, `ogUrl`, `ogTitle`, `ogSiteName` y `ogLocale` los
      // deriva el módulo de la configuración del sitio y de la ruta actual.
      // `ogUrl` en particular no se puede fijar a mano: tiene que ser la
      // dirección de la página que se está viendo.
      ogImage: {
        url: "https://barcosolucionesit.com/img/og-image.png",
        width: 1200,
        height: 630,
        alt: "Barco Soluciones IT — Desarrollo web en Caracas",
        type: "image/png",
      },
      // TODO: añadir la cuenta real de Twitter/X para twitterSite
    },

    // Ninguna query string cambia el contenido de la página, así que
    // ninguna puede entrar en la canonical.
    canonicalQueryWhitelist: [],
    // Las direcciones del sitio ya están en minúsculas.
    canonicalLowercase: true,
    // Cualquier host que no sea el del sitio se redirige con un 301.
    redirectToCanonicalSiteUrl: true,
  },

  schemaOrg: {
    identity: defineOrganization({
      name: "Barco Soluciones IT",
      url: "https://barcosolucionesit.com",
      logo: "https://barcosolucionesit.com/img/logo-barco-light.png",
      // TODO: añadir los perfiles reales (Instagram, LinkedIn, Facebook)
      sameAs: [],
      address: {
        addressLocality: "Caracas",
        addressRegion: "Distrito Capital",
        addressCountry: "VE",
      },
      telephone: "+584241417266",
      email: "info@barcosolucionesit.com",
    }),
  },

  robots: {
    // La API no es un documento: no se indexa.
    disallow: ["/api/**"],
    // Las rutas con `noindex` también se anotan en el `robots.txt`.
    disallowNonIndexableRoutes: true,
    // Los rastreadores de IA (GPTBot, ClaudeBot, PerplexityBot...) se
    // permiten a propósito: que citen al sitio en sus respuestas es parte
    // de la estrategia. Los bots que no son de SEO siguen bloqueados.
    blockAiBots: false,
    blockNonSeoBots: true,
  },

  linkChecker: {
    enabled: true,
    failOnError: false,
  },

  ogImage: {
    // La imagen para redes sociales es un archivo estático, generado por
    // `scripts/generate-og-image.ps1`.
    enabled: false,
  },

  // La protección contra el scraping de Vercel: aquí no aporta nada (el
  // sitio se sirve desde Cloudflare) y su middleware entra en ciclo con el
  // renderer en el bundle de desarrollo.
  skewProtection: {
    enabled: false,
  },

  aiReady: {
    // El módulo genera /llms.txt, /llms-full.txt y /sitemap.md.
    //
    // En el bundle de desarrollo sus rutas entran en ciclo con el renderer
    // ("Cannot access 'renderer$1' before initialization") y la página no
    // arranca. En producción funcionan y se sirven desde el worker, así que
    // el módulo se enciende solo en el build y se apaga en desarrollo, que
    // es donde se trabaja.
    enabled: isProduction,
  },

  gtag: {
    // Se activa sola cuando existe la variable de entorno.
    id: gaId,
    enabled: Boolean(gaId),
    // El script se carga con `defer`: no compite con el primer pintado.
    loadingStrategy: "defer",
    config: {
      // Sin audiencias de publicidad ni de remarketing: la promesa de la
      // política de privacidad es que no hay perfiles para la publicidad.
      allow_google_signals: false,
      send_page_view: true,
    },
  },

  runtimeConfig: {
    // Secretos: NUXT_RESEND_API_KEY / NUXT_TURNSTILE_SECRET_KEY
    resendApiKey: "",
    turnstileSecretKey: "",
    contactEmail: "info@barcosolucionesit.com",
    public: {
      siteUrl: "https://barcosolucionesit.com",
      turnstileSiteKey: "",
    },
  },

  // Tipografía auto-alojada: cero peticiones a Google Fonts desde el
  // navegador, que en Venezuela suele ser el punto más lento de la carga.
  //
  // Son las dos caras del tema Console: Host Grotesk para lo que lee una
  // persona y Atkinson Hyperlegible Mono para lo que midió una máquina.
  fonts: {
    families: [
      { name: "Host Grotesk", provider: "google", weights: [400, 500] },
      {
        name: "Atkinson Hyperlegible Mono",
        provider: "google",
        weights: [400, 500],
      },
    ],
    defaults: {
      weights: [400, 500],
      subsets: ["latin"],
      // `display` no es una opción de @nuxt/fonts: el módulo ya genera los
      // `@font-face` con `font-display: swap`. La clave sobraba y el
      // typecheck la marcaba como error.
      preload: true,
    },
  },

  image: {
    // ipxStatic: las imágenes se generan en el build y se sirven como
    // archivos estáticos, sin gastar CPU del worker en cada visita.
    //
    // En desarrollo se usa el proveedor normal, porque las variantes
    // estáticas solo existen después del build y en desarrollo se verían
    // las imágenes rotas.
    provider: isProduction ? "ipxStatic" : "ipx",
    format: ["webp"],
    // `quality` se omite a propósito: IPX lo reenvía a sharp como texto y
    // sharp lo rechaza ("Expected integer between 1 and 100 for quality").
    // Se usa el valor por defecto de sharp.
    densities: [1, 2],
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536,
    },
  },

  nitro: {
    // En producción el bundle es para Cloudflare Workers (módulo ES). En
    // desarrollo se usa el servidor de Node: la emulación de Cloudflare del
    // servidor de desarrollo tarda minutos en arrancar y no aporta nada
    // mientras se programa.
    //
    // Para probar en Node el bundle de producción:
    //   NITRO_PRESET=node-server npm run build
    preset: process.env.NITRO_PRESET || (isProduction ? "cloudflare_module" : "node-server"),

    cloudflare: {
      // El bundle del worker importa `node:buffer`, `node:process` y
      // `node:path`. Sin el flag de compatibilidad esos módulos no existen
      // en el runtime y el worker no arranca.
      nodeCompat: true,
      // Nitro escribe el archivo de configuración del deploy dentro del
      // build, con el flag de compatibilidad dentro.
      deployConfig: true,
    },
    prerender: {
      crawlLinks: true,
      routes: ["/", "/sitemap.xml", "/robots.txt"],
      failOnError: false,
      // Las páginas prerenderizadas se escriben como `servicios.html` y no
      // como `servicios/index.html`. Es lo que espera el enrutado de
      // Cloudflare: sin esto, `/servicios` responde con un 307 hacia
      // `/servicios/` y la canonical (que no lleva barra) apuntaría a una
      // dirección que redirige.
      autoSubfolderIndex: false,
    },
    rollupConfig: {
      // `sharp` es un módulo nativo: carga su binario con un `require` que
      // depende de la plataforma. El preset de Cloudflare pone
      // `noExternals: true`, y Rollup termina intentando resolver
      // `@img/sharp-wasm32/versions`, que no está instalado.
      external: [/^sharp$/, /^@img\/sharp-/],
    },
  },

  routeRules: {
    "/api/**": {
      // La API responde JSON: es el contrato del formulario, no una página.
      robots: "noindex, nofollow",
      headers: {
        "x-content-type-options": "nosniff",
        "x-frame-options": "DENY",
        "referrer-policy": "strict-origin-when-cross-origin",
      },
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: "es-VE" },
      // Sin sufijo de marca: los títulos se escriben contra un presupuesto
      // de unos 60 caracteres, y " | Barco Soluciones IT" (21 caracteres)
      // empujaba el final del título fuera del recorte de Google, que es
      // justo la parte que lleva el diferenciador.
      titleTemplate: "%s",
      meta: [
        // `charset` y `viewport` no se declaran: Nuxt los pone por su cuenta
        // y nuxt-seo-utils avisa cuando se repiten.
        { name: "theme-color", content: "#080b11" },
        { name: "format-detection", content: "telephone=no" },
      ],
      link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
      script: [
        {
          // El tema se aplica antes del primer pintado, para que no haya
          // parpadeo: el atributo decide el colorway de los tokens.
          innerHTML:
            "(function(){try{var e=document.documentElement;var t=localStorage.getItem('bsi-theme')||'dark';e.dataset.theme=t;e.style.colorScheme=t;}catch(_){}})();",
          tagPosition: "head",
        },
        ...(gaId
          ? [
              {
                // El consentimiento va antes que el script de Google: sin
                // esto se escribe la cookie de medición antes de que la
                // persona conteste. Denegado por defecto; el visto bueno ya
                // guardado sube la analítica.
                innerHTML:
                  "(function(){try{var s=localStorage.getItem('bsi-consent');window.dataLayer=window.dataLayer||[];function g(){window.dataLayer.push(arguments);}g('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:s==='granted'?'granted':'denied',functionality_storage:'denied',personalization_storage:'denied',security_storage:'granted',wait_for_update:500});}catch(_){}})();",
                tagPosition: "head" as const,
              },
            ]
          : []),
      ],
    },
  },
});
