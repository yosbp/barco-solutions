# Barco Soluciones IT

Sitio web de la agencia de desarrollo web en Caracas. Construido con **Nuxt 4**, **Tailwind CSS v4** y desplegado en **Cloudflare Workers**.

---

## Stack

| Capa       | Tecnología                                                                                                                          |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Framework  | Nuxt 4.7 (Vue 3.5, Vue Router 5)                                                                                                    |
| UI         | Tailwind CSS v4 (vía `@tailwindcss/vite`) + tokens del tema Console                                                                 |
| Diseño     | `design.md` (sistema cerrado) · `app/assets/css/tokens.css` · `app/assets/css/base.css`                                             |
| SEO        | `@nuxtjs/seo`: `nuxt-seo-utils`, `nuxt-schema-org`, `nuxt-site-config`, `@nuxtjs/robots`, `@nuxtjs/sitemap`, `@nuxtjs/link-checker` |
| Imágenes   | `@nuxt/image` con el proveedor `ipxStatic` (se generan en el build)                                                                 |
| Tipografía | `@nuxt/fonts` — Inter + Space Grotesk auto-alojadas                                                                                 |
| Medición   | `nuxt-gtag` (se activa con `NUXT_PUBLIC_GA_ID`)                                                                                     |
| Servidor   | Nitro → preset `cloudflare_module` (Cloudflare Workers)                                                                             |
| Formulario | Ruta Nitro `POST /api/contact` + Resend + Cloudflare Turnstile                                                                      |
| Calidad    | ESLint (`@nuxt/eslint`), Prettier, `nuxt typecheck`, Hallmark `sloplint`                                                            |

Sin dependencias legacy: se eliminaron WOW.js, Isotope, Pace.js, Splitting, simpleParallax, Swiper, vue3-particles, vue3-count-to, vue3-circle-progress y Sass.

---

## Puesta en marcha

```bash
npm install
npm run dev      # http://localhost:3000
```

Requisitos: **Node 24.15+** (o 22.22.3+). Verifica tu versión con `node -v`.

### Otros comandos

```bash
npm run lint       # ESLint
npm run lint:fix   # ESLint con autofix
npm run format     # Prettier
npm run typecheck  # vue-tsc
npm run build      # Build de producción (salida en .output/)
```

### Variables de entorno

Copia `.env.example` a `.env` y rellénalo. Los secretos del formulario se publican en Cloudflare con `wrangler secret put` (ver más abajo).

---

## Estructura

```
app/
  app.vue                 # Raíz de la app
  error.vue               # Página 404 / error
  assets/css/main.css     # Tailwind + los alias de los tokens del tema
  assets/css/tokens.css   # Los tokens del tema (fuente de verdad)
  assets/css/base.css     # Lo que el Floor ya decidió y los controles
  components/             # Componentes (auto-importados)
  composables/            # useSeo, useTheme, useTurnstile
  data/                   # Contenido editable: servicios, proyectos, FAQ…
  layouts/default.vue     # Layout con cabecera, pie y skip-link
  pages/                  # Rutas (auto-importadas)
  plugins/canonical.ts    # Canonical URL como red de seguridad
design.md                 # El sistema cerrado del proyecto
server/
  api/                    # Rutas de API (contacto)
  middleware/             # Redirect a la dirección canónica
public/                   # Archivos estáticos
scripts/                  # Utilidades (imagen OG, capturas)
wrangler.jsonc            # Configuración de Cloudflare Workers
```

## El sistema de diseño

`design.md` es el sistema cerrado: lo leen todas las páginas y se cambia a
propósito. Los tokens viven en `app/assets/css/tokens.css` y los controles en
`app/assets/css/base.css`; `main.css` los expone a Tailwind con nombres que
no chocan (`bg-ground`, `text-fg`, `border-hair`, `text-signal`…).

Dos reglas del tema que no se negocian:

- **Sin sombras, sin resplandores, sin degradados sobre una superficie.** La
  profundidad es peso y escala: tres pasos de suelo y paneles cortados con un
  pelo de 1px.
- **Sin "eyebrows".** Nada de texto corto en versalitas con tracking antes de
  un título. Las etiquetas usan `.label` (la cara del cuerpo, un paso más
  pequeña, en sentence case).

La revisión automática la hace Hallmark:

```bash
node C:\Users\Yosmar\.agents\skills\hallmark\scripts\sloplint.mjs app --genre modern-minimal --render --url http://localhost:3000/
```

Cero `FAIL` es el piso; los `REFLEX` se resuelven o se anotan en la marca del
CSS, con tres campos separados por `·`: evidencia, y por qué la casa lo hace
así (`/* Hallmark · waive 49b · la evidencia en la página · la razón */`).

### Las utilidades

```bash
node scripts/check-text.mjs      # busca texto roto (mojibake) en el repo
node scripts/word-count.mjs      # palabras de los textos largos del portafolio
node scripts/measure-screen.mjs <url> [y] [alto]   # palabras por pantalla
node scripts/section-count.mjs <url>...            # bloques de primer nivel
node scripts/agency-scan.mjs <url>...             # estructura de webs de agencia
node scripts/shot.mjs <url> <salida.png> [ancho] [alto] [scrollY]
node scripts/svg-to-webp.mjs    # rasteriza los SVG del portafolio
node scripts/portfolio-shots.mjs <home> <senales> [dashboard] [instagram]
```

El presupuesto de palabras por pantalla lo fija el linter de Hallmark
(`sloplint`), que también mide el contraste, los estados de foco, el
desbordamiento horizontal y el SEO en el navegador real.

### Las imágenes del portafolio

Las capturas de los proyectos se toman con Chrome y se convierten con
`scripts/portfolio-shots.mjs`:

```bash
node scripts/portfolio-shots.mjs <caracascity-home.png> <senales.png> [dashboard.png] [instagram.png]
```

El diagrama del cálculo de la señal es un SVG propio
(`public/img/portfolio/senales.svg`) que se rasteriza con
`scripts/svg-to-webp.mjs`.

---

## Despliegue en Cloudflare Workers

El build genera una salida lista para Workers (`main: .output/server/index.mjs`).

### 1. Publicar

```bash
npx wrangler login
npm run deploy        # = npm run build && wrangler deploy
```

### 2. Dominio

En el panel de Cloudflare:

**Workers & Pages → tu Worker → Settings → Domains & Routes → Add Custom Domain**
→ `barcosolucionesit.com` y `www.barcosolucionesit.com`.

- Ojo: el hosting actual (cPanel) puede seguir sirviendo `info@barcosolucionesit.com`.
  **No borres los registros MX ni el SPF** si el correo vive ahí.

### 3. Secretos

```bash
npx wrangler secret put NUXT_RESEND_API_KEY        # envío del formulario
npx wrangler secret put NUXT_TURNSTILE_SECRET_KEY  # anti-bot (opcional)
```

Sin `NUXT_RESEND_API_KEY` el formulario sigue funcionando, pero los mensajes solo
quedan registrados en los logs del worker (`npx wrangler tail`).

### 4. Alternativa: Cloudflare Pages

El mismo build sirve para Pages. Crea un proyecto de Pages conectado al
repositorio con:

- **Build command:** `npm clean-install && npm run build`
- **Build output directory:** `dist` (Nitro escribe el `wrangler.jsonc` del
  deploy dentro del build; por eso `nitro.cloudflare.deployConfig` está en `true`)

### 5. Automatizar con GitHub Actions

Define en el repositorio:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

El workflow `.github/workflows/ci.yml` hace lint + typecheck + build en cada push y
publica en Cloudflare cuando `master` recibe un push.

---

## Decisiones que conviene conocer antes de tocar el código

**El `titleTemplate` no lleva el nombre de la marca.** Los títulos se escriben
contra un presupuesto de unos 60 caracteres, y " | Barco Soluciones IT" (21
caracteres) empujaba el final del título fuera del recorte de Google, que es
justo la parte que lleva el diferenciador. El nombre del sitio aparece en
`og:site_name` y en el `WebSite` schema, que es lo que usan las tarjetas de
redes sociales y el "nombre del sitio" del resultado de Google en móvil.

**La canonical se emite desde dos sitios a propósito.** `nuxt-seo-utils` escribe
un `<link rel="canonical">` en cada ruta, y `app/plugins/canonical.ts` escribe
la misma etiqueta desde el código de la aplicación. El módulo se puede
desactivar en silencio cuando una actualización deja de cumplir la versión de
Nuxt, y una canonical que desaparece así solo se nota semanas después en Search
Console. Las dos etiquetas llevan la misma `key`, así que unhead escribe una.

**La imagen para redes sociales es un archivo estático**, generado por
`scripts/generate-og-image.ps1` y servido desde el propio dominio. El módulo
`nuxt-og-image` está desactivado (`ogImage: { enabled: false }`).

**Las imágenes se generan en el build** con el proveedor `ipxStatic`: se
escriben en el output y se sirven como archivos estáticos, sin gastar CPU del
worker en cada visita. `quality` se omite a propósito: IPX lo reenvía a sharp
como texto y sharp lo rechaza.

**El payload va dentro del HTML** (`experimental.payloadExtraction: false`). La
extracción escribe el payload en un archivo aparte y el cliente lo pide con
`fetch()` al precargar un enlace, lo que en un worker significa un render extra
de la página entera por cada enlace que entra en pantalla.

**`nitro.cloudflare.nodeCompat` es obligatorio**: el bundle del worker importa
`node:buffer`, `node:process` y `node:path`, y sin el flag esos módulos no
existen en el runtime. `deployConfig` hace que Nitro escriba el archivo de
configuración del deploy dentro del build.

**`sharp` va como externo** (`nitro.rollupConfig.external`): es un módulo
nativo y el preset de Cloudflare pone `noExternals: true`, con lo que Rollup
termina intentando resolver `@img/sharp-wasm32/versions`, que no está
instalado en la plataforma del build.

**`oxc-parser` está fijado** en `package.json`. Es una dependencia transitiva de
Nuxt con rangos abiertos: npm 10 (la imagen de Cloudflare) y npm 11 (el de tu
máquina) resuelven versiones distintas y `npm ci` deja de funcionar con
"Missing: oxc-parser@… from lock file". Con la versión fijada, ambos npm
resuelven lo mismo.

**El módulo de "AI ready" se enciende solo en producción.** Genera
`/llms.txt`, `/llms-full.txt` y `/sitemap.md`, y en el bundle de desarrollo
sus rutas entran en ciclo con el renderer y la página no arranca. En el build
funcionan y se sirven desde el worker.

**La protección contra el scraping de Vercel está apagada**: aquí no aporta
nada (el sitio se sirve desde Cloudflare) y su middleware entraba en el mismo
ciclo.

**El servidor de desarrollo usa Node, no la emulación de Cloudflare.** La
emulación tarda minutos en arrancar y no aporta nada mientras se programa.
El bundle de producción sí es para Workers.

---

## Editar contenido

Todo el contenido editable vive en `app/data/`:

| Archivo           | Qué contiene                                                            |
| ----------------- | ----------------------------------------------------------------------- |
| `site.ts`         | Nombre, descripción, WhatsApp, correo, ciudad, horarios, redes sociales |
| `services.ts`     | Los 6 servicios (título, grupo, línea de resultado, qué incluye, qué recibes) |
| `projects.ts`     | Los proyectos del portafolio (uno por objeto, con su cifra y su enlace a producción) |
| `clients.ts`      | Logos de clientes                                                       |
| `faq.ts`          | Preguntas frecuentes: lee los rangos de `pricing.ts`                    |
| `pricing.ts`      | Rangos de precio en USD (borrador): los leen el hero y la FAQ           |
| `process.ts`      | Cifras de la banda y diferenciales                                      |
| `testimonials.ts` | Testimonios (array vacío por ahora)                                     |

El contenido no tiene Markdown: todo son datos de TypeScript. Así el copy se
revisa en un solo sitio y el HTML sale con el mismo estilo en cada página.

---

## Pendientes antes de publicar

1. **Redes sociales**: `app/data/site.ts` → `socials` y `schemaOrg.identity.sameAs`
   en `nuxt.config.ts` están vacíos. Pega las URLs reales de Instagram, LinkedIn
   o Facebook; el pie y los datos estructurados las muestran automáticamente.
2. **Testimonios**: `app/data/testimonials.ts` está vacío a propósito (no se
   inventan reseñas). La sección solo aparece cuando hay entradas reales.
3. **Detalles de los proyectos**: revisa `app/data/projects.ts` con el cliente y
   ajusta el texto de "reto / qué hicimos / qué entregamos".
4. **Dirección física**: el schema.org tiene `addressLocality: Caracas` y
   `addressCountry: VE`. Si la empresa tiene una dirección, añádela en
   `nuxt.config.ts` → `schemaOrg.identity.address` y da de alta el Perfil de
   Empresa en Google.
5. **Correo**: el dominio no tiene registros MX visibles. Si el correo de
   `info@barcosolucionesit.com` no llega, revisa el hosting del correo.
6. **Google Analytics**: define `NUXT_PUBLIC_GA_ID` para activar la medición.
   Ya está montado el modo de consentimiento (ver más abajo); solo falta el
   ID de medición real.
7. **Turnstile** (opcional): define `NUXT_PUBLIC_TURNSTILE_SITE_KEY` en
   `wrangler.jsonc` o como variable pública en el panel de Cloudflare.
8. **Fotos propias**: la portada usa capturas reales de los proyectos. Si
   consigues fotos del equipo, del local o de un cliente, entran mejor que
   cualquier gráfico.
9. **Más logos de cliente**: la franja de clientes es el hueco visible del
   sitio. Con un solo logo se ve vacía; con tres o cuatro se sostiene. Las
   agencias internacionales (Instrument, Koto, Locomotive) la llenan de
   marcas y es el bloque que más prueba el trabajo.
10. **Una banda de novedades**: las agencias internacionales la tienen ("Latest",
    "Studio news"). Es el bloque que más fácil se queda viejo: solo entra si
    hay algo que contar.
11. **Search Console** y **Perfil de Empresa en Google**: pendientes de dar de
    alta el dominio nuevo.
12. **Precios**: `app/data/pricing.ts` es un borrador armado con los precios que
    publican las agencias venezolanas. Cámbialo por los tuyos antes de publicar:
    de ahí salen el "desde USD 250" del hero y los rangos de la FAQ.

### Lo que se movió de sitio

- La FAQ de la home lleva los rangos de precio y las preguntas de siempre. Las
  formas de pago viven en el bloque de contacto y la garantía, en la ficha de
  cada servicio (en `/servicios`).
- Los resúmenes de los proyectos se acortaron para que la home quepa en el
  presupuesto de palabras; el texto largo sigue en cada ficha de caso.

---

## Medición (Google Analytics 4)

La medición se activa sola con `NUXT_PUBLIC_GA_ID` (formato `G-XXXXXXXXXX`).
Sin esa variable no se carga el script de Google ni aparece el aviso de
cookies, y el sitio no pide nada.

Con la variable puesta, el sitio funciona así:

- **Denegado por defecto.** El script que va en el `<head>` pone el
  consentimiento en `denied` antes de que se cargue el de Google, así que no
  se escribe ninguna cookie antes de que la persona conteste. Hasta que
  decide, Google solo recibe pings sin identificar.
- **El aviso.** `app/components/ConsentBanner.vue` sale abajo con dos botones:
  _Aceptar_ y _Solo los necesarios_. La decisión se guarda en `localStorage`
  (clave `bsi-consent`) y se le pasa a Google con un `consent update`.
- **Se puede cambiar.** El pie tiene el enlace _Preferencias de cookies_, que
  vuelve a abrir el aviso (`app/composables/useConsent.ts`).
- **Sin publicidad.** `allow_google_signals: false`: no hay audiencias de
  publicidad ni de remarketing, que es lo que promete la política de privacidad.
- **El CSP.** `public/_headers` tiene que permitir `https://www.googletagmanager.com`
  en `script-src` y `https://*.google-analytics.com` en `connect-src`, o el
  navegador bloquea el script y la consola se llena de errores.

Para probarlo sin una propiedad real, arranca con un ID de mentira:

```bash
NUXT_PUBLIC_GA_ID=G-TEST1234 npm run dev
node scripts/consent-check.mjs http://localhost:3000/
```

El script imprime, paso a paso, el banner, lo que hay en el `dataLayer`, lo que
se guarda en el navegador y qué cookies aparecen.

---

## Licencia

Código propiedad de Barco Soluciones IT.
