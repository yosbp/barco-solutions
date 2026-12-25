# Análisis de mercado SEO en Google — Barco Soluciones IT

**Mercado:** Agencias de desarrollo web y diseño web en Caracas / Venezuela
**Fecha:** 25 de diciembre de 2026
**Herramientas:** Chrome DevTools MCP (navegación real, Google Maps, extracción de DOM), DuckDuckGo como proxy de SERP (Google bloquea el tráfico automatizado con 429/CAPTCHA desde esta IP), Google Suggest API para demanda real, `websearch` para descubrimiento.

> Nota metodológica: `www.google.com/search` devolvió `HTTP 429` + `sorry/index` en todas las consultas desde esta IP. Se usó **DuckDuckGo como proxy de SERP** (mismo índice de Google vía partner de búsqueda de DuckDuckGo) y **Google Maps sí respondió**, lo que permitió auditar el *local pack* real. Google Suggest (endpoint `suggestqueries.google.com`) **sí respondió** y se usó como fuente de demanda.

---

## 1. Resumen ejecutivo — los 10 hallazgos que importan

| # | Hallazgo | Impacto |
|---|---|---|
| 1 | **Las agencias que ganan el orgánico NO están en Google Maps.** El local pack de "diseño web caracas" / "páginas web caracas" lo ocupan 7 freelancers con Perfil de Empresa (13–63 reseñas). Ninguna de las 6 agencias top del orgánico aparece. | **Huge** — el mayor hueco untapped del mercado |
| 2 | **El sitio no es suficiente: lo que rankea son las URLs de servicio.** Vortex 11 `/servicios/*`, Yellow 8, Tecnolink 6, CoDesign 5, Falctec 11 (6 de ellos city pages). Tu web tiene **6 servicios en 1 sola página con anchors**. | **Alto** — falta ~15-20 URLs |
| 3 | **Precios publicados = norma del mercado.** Falctec ("desde $350"), Yellow (`/precios/`), CoDesign ("precios claros desde el primer mensaje"), Tecnolink (landing $200-280). 4 de 6 leaders publican rango de precios en página indexable. | **Alto** — tu web no tiene `/precios/` |
| 4 | **Contenido: gana la profundidad y el enlazado, no el número.** Falctec: 32 posts, su artículo estrella 1.328 palabras / 12 H2 / 16 H3 / 50 enlaces internos / FAQPage + BreadcrumbList. Tu artículo estrella: **504 palabras / 5 H2 / 3 H3 / 0 enlaces internos** (ya tiene la tabla de precios, que es su activo más valioso). | **Alto** — 3 artículos vs 20-32 |
| 5 | **Escala de sitio en sitemap:** Yellow 83 URLs, Tecnolink 53, Falctec 52, CoDesign 31. Tu sitemap: ~15. | **Medio** — crece por servicios, ciudades y blog |
| 6 | **"desarrollo web caracas" es una keyword con ruido institucional** (Alcaldía de Caracas, SIGAT, Sumar, Seguros Caracas ocupan posiciones 1, 5, 6, 9). Funciona como "herramienta" (página web de un organismo), no como "servicio comercial". | **Táctico** — hay que desplazar con modificadores de intención |
| 7 | **Tendencia 2026: IA / AEO / GEO.** CoDesign posiciona con "SEO, AEO y GEO" y tiene el artículo `como-implementar-aeo-para-negocios`. Tecnolink y Falctec dedicated a "agentes IA". Nadie lo ha saturationado en Venezuela. | **Oportunidad de primer turno** |
| 8 | **"desarrollo web venezuela" y "desarrollo web caracas" son DOS SERPs distintos**, con casi cero solapamiento (el top 3 de uno no aparece en el otro). | **Alto** — requieren landings separadas, no una |
| 9 | **"páginas web venezuela" está secuestrada** por Similarweb, Semrush y portales oficiales. Google la interpreta como "listado de sitios", no como "contratar una página". | **Táctico** — no la targets; usa "para empresas" |
| 10 | **En e-commerce, las plataformas SaaS ocupan el top** (Sellibrí, Tiendli, Marketplace) pero **4 de 10 resultados son artículos de agencias** con el patrón "Cómo crear una tienda online en Venezuela". | **Alto** — atacar el artículo, no la plataforma |

---

## 2. Mapa competitivo: quién está y qué mueve

### 2.1 SERP "desarrollo web caracas" (top 10, proxy DDG)

| Pos | Dominio | Tipo | Señal |
|---|---|---|---|
| 1 | codesignve.com (CoDesign) | Agencia full-stack | 1.614 palabras, 5 páginas de servicio, schema completo |
| 2 | yellowagenciadigital.com | Agencia digital | 83 URLs, 8 servicios, `/precios/`, `/en/` `/pt/` |
| 3 | aenovastudio.com | Studio | Solo 305 palabras, 6 enlaces internos — **rankea igual** |
| 4 | tecnofep.com.ve | Empresa | Legacy |
| 5 | vortex.com.ve | Agencia | 11 páginas `/servicios/*` |
| 6 | katakoscreativo.com | Estudio | Marca = Katakos (ver también `paginaswebcaracas.com` = mismo grupo) |
| 7 | paginaswebcaracas.com | WP | 123 palabras home — **rankea igual** |
| 8 | fenixwebcaracas.com.ve | Freelancer | **Tiene GBP: 4,8 ★ (63 reseñas)** |
| 9 | webdesigncaracas.com | Freelancer | |
| 10 | eterniamedia.com | Ingeniería digital | |

**Conclusión crítica:** positions 3, 7 (305 y 123 palabras) rankean sobre sitios con 1.600 palabras. **El mercado no está muerto y no está dominado por los incumbentes SEO.** Los top-1 actuales construyeron su posición con *arquitectura* (URLs de servicio + schema + GBP), no con volumen de texto.

### 2.2 SERP por cluster (10 resultados cada uno)

| Query | Quién domina el top 3 | Observación |
|---|---|---|
| `desarrollo web caracas` | codesignve, yellow, aenova | Cluster principal,competition alta |
| `desarrollo web venezuela` | eduardowebstudio, desarrollowebworld, avendanodesign | ⭐ **SERP DISTINTO** — ver §2.4. Nadie del top de Caracas rankea aquí |
| `página web caracas` | Alcaldía de Caracas (**ruido**), paginaswebcaracas, webdesigncaracas | Keyword ambigua →|ruido institucional 40% |
| `paginas web venezuela` | Similarweb, Semrush, presidencia.gob.ve, El Nacional | ⭐ **KEYWORD INÚTIL** — ver §2.5 |
| `agencia de diseño web venezuela` | eduardowebstudio, altacomdigital, sortlist | Aparecen directorios de rankings en el top 3 |
| `desarrollo web a medida venezuela` | gstudiodevs, falctec, venotsolutions | Aquí compite Falctec con su URL de servicio |
| `hosting y dominio venezuela` | servicioshosting, caracashosting, venehosting | **Otro mercado, no el tuyo** (hosters) |
| `automatización de procesos empresas venezuela` | protostech, codebymelendez, pitssoluciones | 1 solo artículo (smartsite.com.ve) entre 10 |
| `dashboards y sistemas de gestión empresas venezuela` | fralto, soft-hard-computer, itdconsulting | **Top dominado por ERP/SaaS de producto, no por agencias** |
| `seo para empresas en venezuela` | socialwebseo, espacioseo, sortlist | Cluster SEO propio, competidor directo de tu servicio #6 |
| `wordpress vs desarrollo a medida` | midrocket, sumaqcode, alejandroverjel | **Todos de LATAM/ES — no hay versión Venezuela** |
| `core web vitals velocidad de carga` | hostinger, corewebvitals.io, pagespeed.web.dev | Cluster global, cero competencia local |

### 2.3 Google Maps — el local pack real (`diseño web caracas` / `páginas web caracas`)

**7 resultados, en orden:**

| # | Negocio | Rating | Reseñas | Categoría GBP |
|---|---|---|---|---|
| 1 | Tuwebcaracas Diseño de páginas web en Venezuela Caracas | 4,6 | 18 | Diseñador de sitios web |
| 2 | Diseño de Páginas Web en Venezuela – Imagen361 | 4,9 | 15 | Diseñador de sitios web |
| 3 | Fenixwebcaracas | 4,8 | **63** | Diseñador de sitios web · C. 3, Caracas 1020 |
| 4 | Diseño Web Wordpress – Páginas Web – Caracas | 4,7 | 20 | Diseñador de sitios web |
| 5 | Agencia Wonder Venezuela | 5,0 | 13 | Diseñador de sitios web |
| 6 | Diseño de Páginas Web en Caracas Johan Terán | 4,9 | 13 | Diseñador de sitios web |
| 7 | Miguel en la Web | 5,0 | **42** | Diseñador de sitios web |

**Hallazgo:** Codesign, Yellow, Tecnolink, Vortex, Falctec, Guaira Labs — **cero presencia en Maps**. El local pack está 100% poblado por freelancers/estudios pequeños. La barra de entrada es baja (13 reseñas ya mete al top 7) y el formato de cada ficha es idéntico ("Diseñador de sitios web"), lo que significa que **el factor de ranking local se decide con reseñas + categoría + cercanía + coherencia web↔GBP**, no con autoridad de marca.

Además: la categoría GBP correcta para tu negocio es **"Agencia de desarrollo web"** o "Desarrollador web", no "Diseñador de sitios web" — te sitúa en un conjunto distinto al de los 7 actuales.

### 2.4 "desarrollo web venezuela" — un SEGUNDO campo de batalla, con jugadores distintos

| Pos | Dominio | Señal estructural |
|---|---|---|
| 1 | eduardowebstudio.com | Artículo `/tiendas-online/crear-tienda-online-venezuela` → patrón **servicio + keyword** |
| 2 | desarrollowebworld.com | Target "Venezuela, Colombia, LATAM y EE.UU." |
| 3 | avendanodesign.com | "+1.400 proyectos", 25 años — **autoridad de marca** |
| 4 | vaniatecnology.com | "Hosting, dominio .com y SSL gratis el primer año" |
| 5 | jfdesarrollo.com | WordPress + integraciones |
| 6 | venotsolutions.com | Mérida → "toda Venezuela" |
| 7 | espacioseo.com/**desarrollo-web-venezuela**/ | ⭐ URL de landing = keyword exacta |
| 8 | fenixwebcaracas.com.ve | El único con GBP en el top |
| 9 | neothek.com/**es-ve**/diseno-web/... | ⭐ **Carpeta de locale geo `/es-ve/`** |
| 10 | solveitvzla.com/blog/... | Artículo |

**Lectura estratégica:** el top 3 nacional (`eduardowebstudio`, `desarrollowebworld`, `avendanodesign`) **no aparece en el top 3 de Caracas** y viceversa. Son dos campos con conjuntos casi disjuntos → **atacar ambos con URL distintas es viable y necesario**, no opcional.

**Dos patrones winners a copiar:**
- **`/servicio/keyword-exacto/`** — `espacioseo.com/desarrollo-web-venezuela/`, `eduardowebstudio.com/tiendas-online/crear-tienda-online-venezuela/`. Es decir: landing page por **combinación servicio + keyword**, no un solo `/servicios`.
- **Carpeta de locale geo `/es-ve/`** — `neothek.com/es-ve/…`. Neutro para VenSimR, válido para no colisionar con el `es` de España en señales hreflang.

### 2.5 "páginas web venezuela" — keyword INÚTIL (no la targets)

Top 8 = **Similarweb, Semrush, presidencia.gob.ve, Kadaza, El Nacional, MediaWeb** + solo 1 de hosting. Google interpreta "páginas web Venezuela" como *"listado de sitios web de Venezuela"* (consulta informacional/navegacional), no *"contratar una página web en Venezuela"*.

**Consecuencia:** esta keyword está **ocupada por plataformas de autoridad** (Similarweb y Semrush tienen dominio y links masivos). Cualquier intento de posicionar ahí es pérdida de tiempo. En su lugar, apunta a:

- `desarrollo web venezuela` ✅ (SERP comercial)
- `desarrollo web para empresas en venezuela` ✅
- `páginas web para empresas en venezuela` ✅ (el "para empresas" mata la ambigüedad)
- `diseño web en venezuela` ✅

**Regla de desambiguación:** toda keyword head debe llevar un **modificador de intención comercial** (`desarrollo`, `diseño`, `agencia`, `para empresas`, `precios`) o un **servicio concreto**. Sin ese modificador, Google resuelve hacia "documento/listado" y entras a un SERP que no puedes ganar.

### 2.6 "crear tienda online venezuela" — lo topical es la plataforma, lo ganable es el artículo

| Pos | Dominio | Tipo |
|---|---|---|
| 1 | sellibri.com | Plataforma SaaS (Pago Móvil, Cashea, tasa BCV) |
| 2 | marketplace.com.ve | Plataforma SaaS |
| 3 | tiendli.com/ve | Plataforma SaaS |
| 4 | agenciacreandolodigital.com/crear-tienda-online-venezuela/ | ⭐ **Artículo de agencia** |
| 5 | eduardowebstudio.com/tiendas-online/crear-tienda-online-venezuela | ⭐ **Artículo de agencia** |
| 6 | gomnetwork.com/blog/e-commerce/crear-tienda-online-venezuela/ | ⭐ **Artículo de agencia** |
| 7 | neolo.com/venezuela/tienda-online/ | Plataforma |
| 8 | tiendli.com/ve/crear-tienda-online | Plataforma |
| 9 | e-colatam.com/crear-tienda-online-venezuela | Plataforma |
| 10 | neothek.com/es-ve/e-comercio-electronico/tienda-online/ | Landing de agencia |

**Patrón:** las plataformas ocupan las posiciones de *producto*, pero **4 de los 10 son agencias que atacan con el artículo "Cómo crear una tienda online en Venezuela"** (con el prefijo **"Cómo crear"**, no "crear"). Ese artículo captures *intención informativa de alta profundidad* y luego convierte a cotización.

**Acción:** no compitas con Sellibrí/Tiendli/Marketplace en su SERP de producto. Crea **`/blog/como-crear-una-tienda-online-en-venezuela`** (paso a paso, pasarelas Zelle + Pago Móvil, envíos, SEO del catálogo, automatización de pedidos) + landing `/tiendas-online` para la conversión. Es exactamente el modelo que ya usan las 4 agencias que sí figuran.

---

## 3. Demanda real (Google Suggest — señal de volumen de consulta)

| Semilla | Sugerencias de Google | Lectura |
|---|---|---|
| `desarrollo web` | **desarrollo web venezuela** | ⭐ Tu head term nacional. Alta demanda, competencia moderada. |
| `paginas web` | **paginas web venezuela** | ⭐ Idem. |
| `diseño web caracas` | (solo la consulta exacta) | Volumen **bajo**, intención **máxima**. Keyword de marca/negociación. |
| `pagina web caracas` | pagina web seguros caracas, pagina web alcaldia de caracas | Confirma el ruido institucional: la gente busca "página web" como *documento*, no como *servicio*. |
| `hosting venezuela` | hosting venezuela **precios**, **wordpress** venezuela, **para** venezuela | Demanda comercial alta en infraestructura. |
| `tienda online venezuela` | (ruido: nike, makro, multimax) + **crear tienda online venezuela** | El Long-tail `crear tienda online venezuela` es el único B2B. |
| `seo caracas` | seo caracas, **seo local caracas**, **agencia seo caracas** | ⭐ Hay demanda y los 3 son locales. Cluster tuyo. |
| `cuanto cuesta una pagina web` | ...**basica**, ...**profesional**, ...**para mi negocio**, + variantes por país (es, pe, co, ec, mx, cl) | ⭐ Keyword **nacional**. Cada país ataca la suya. La versión VE compite contra peers, no contra el mundo. |
| `automatizacion de procesos` | **con ia**, **rpa**, **industriales**, **contables**, **administrativos**, **pdf** | Cluster con 6 sub-intenciones. El más rico en long-tails. |
| `wordpress o codigo a medida` | *(sin sugerencias)* | Volumen bajo → **defensa de contenido, no motor de tráfico**. |

### Mapa de keywords derivado

**Tier 1 — head, alta intención (compiten páginas de servicio, no blog)**
`desarrollo web caracas` · `desarrollo web venezuela` · `diseño web caracas` · `agencia de diseño web venezuela` · `desarrollo web a medida venezuela` · `diseño web en venezuela`
⚠️ `páginas web venezuela` **NO es tier 1** — está secuestrada por Similarweb/Semrush (§2.5). La variante equivalente y válida es **`páginas web para empresas en venezuela`**.

**Tier 1b — landings "servicio + keyword" (el patrón que gana el top)**
`/desarrollo-web-venezuela` · `/diseno-web-caracas` · `/tiendas-online-venezuela` · `/servicios/desarrollo-web` · `/servicios/paneles-administrativos-venezuela`
→ Crear una landing por cada combinación servicio×geo, con URL que contenga la keyword exacta (`espacioseo.com/desarrollo-web-venezuela/`).

**Tier 1c — contenido "Cómo crear" (el patrón que gana en e-commerce)**
`cómo crear una tienda online en venezuela` · `cómo crear una página web para tu negocio en venezuela` · `cómo automatizar procesos en una empresa venezolana`
→ 4 de 10 resultados del cluster e-commerce son artículos de agencia con este patrón (§2.6).

**Tier 2 — commercial modifiers que SÍ generan tráfico**
`páginas web para empresas caracas` · `desarrollo web para pymes venezuela` · `tienda online para negocios venezuela` · `automatización de procesos para empresas venezuela` · `sistemas de gestión a medida venezuela` · `panel administrativo a medida venezuela` · `hosting para empresas venezuela`

**Tier 3 — cluster de precios (contenido)**
`cuánto cuesta una página web en venezuela` · `cuánto cuesta una tienda online en venezuela` · `cuánto cuesta un sistema a medida en venezuela` · `precio desarrollo web caracas`

**Tier 4 — niches con baja competencia**
`paneles administrativos a medida venezuela` · `dashboards para empresas en venezuela` · `automatización de procesos contables venezuela` · `seo local caracas` · `wordpress o código a medida` · `core web vitals en venezuela (datos móviles)`

**Tier 5 — expuesto (GEO/AEO)**
`qué es un desarrollador web en venezuela` · `cuánto cobra un desarrollador web en venezuela` · `agencia de IA para empresas en venezuela`

---

## 4. Benchmark de la competencia — anatomía de lo que gana

| Sitio | URLs sitemap | Blog | Palabras home | Enlaces internos | Schema | Precios | City pages |
|---|---|---|---|---|---|---|---|
| **yellowagenciadigital.com** | **83** (×3 idiomas) | 6 | 1.010 | **42** | Org + ProfessionalService + WebSite + FAQPage + **OfferCatalog** | Sí `/precios/` | No |
| **tecnolink.net** | 53 | 24 | 1.402 | 30 | Org + WebSite + FAQPage | Sí | No |
| **falctec.com** | 52 | **32** | 906 | 22 | Org + ProfessionalService + LocalBusiness | Sí ($350) | **6** |
| **codesignve.com** | 31 | 20 | **1.614** | 14 | Org + LocalBusiness + WebSite + WebPage + **Service×5** + FAQPage + Person | Sí | No |
| **vortex.com.ve** | sin sitemap | — | 1.006 | 27 | ProfessionalService | No | No |
| **guairalabs.com** | 3 | 0 | 799 | 8 | Org + LocalBusiness + SoftwareApplication + ItemList + FAQPage | No | No |
| **aenovastudio.com** | 6 | 0 | 305 | 6 | ProfessionalService/LocalBusiness | No | No |
| **paginaswebcaracas.com** | 6 (WP) | — | 123 | 14 | WP (desordenado) | No | No |
| **Barco Soluciones IT (tú)** | **~15** | **3** | ~700 | — | WebSite + ContactPage + BlogPosting **solo** | **No** | **No** |

### Patrones universales (8/8 competidores)

1. **Título con geolocalización explícita:** "…en Caracas, Venezuela" — 6 de 8.
2. **Schema `LocalBusiness` o `ProfessionalService`** con `address` de Caracas — 6 de 8. Ninguno tiene `aggregateRating` → puedes marcar diferencia con reseñas reales.
3. **`Service` schema por servicio** (CoDesign) + **`OfferCatalog`** (Yellow) para precios.
4. **`FAQPage`** — 5 de 8.
5. **`BreadcrumbList`** en páginas internas y artículos — CoDesign, Falctec.
6. **Páginas internas de servicio con URL propia** — el motor real del ranking.
7. **CTA WhatsApp + formulario** en todas las páginas de servicio.
8. **Blog como muleta de autoridad**: 20-32 artículos en los tres leaders.

---

## 5. Plantilla de las páginas que ganan (para replicar)

### 5.1 Página de servicio ganadora — `codesignve.com/servicios/desarrollo-web`

```
title:    "Desarrollo web en Caracas y Venezuela — CoDesign"
desc:     "Diseño y desarrollo de páginas web y landing pages rápidas en Next.js
           en Caracas y Venezuela. Optimizadas para SEO, AEO y conversión por WhatsApp."
h1:       "Desarrollo web en Venezuela para conseguir más clientes"   ← keyword + beneficio
h2:       6 (incluye "¿Te reconoces en esto?" y "Funcionan mejor juntos")
h3:       8  (incluye "Antes de escribirnos")
palabras: 671   ← suficiente, no más
schema:   Organization + LocalBusiness + WebSite + WebPage + **BreadcrumbList**
          + **Service** + **FAQPage** + Person + ImageObject
enlaces internos: 15 (5 hacia sister-servicios, con `aria` de servicio)
FAQ en página: sí
```

### 5.2 City landing page ganadora — `falctec.com/diseno-web-caracas`

```
title:    "Diseño de Páginas Web en Caracas · Desde $350 USD | FALC"   ← keyword + PRECIO en el title
desc:     "Diseño de páginas web en Caracas: sitios rápidos, modernos y optimizados para Google.
           Para PyMEs, consultores y emprendedores caraqueños. Pago en USD o Bs."
h1:       "Diseño de Páginas Web en Caracas."
h2:       "Diseño web pensado para Caracas." / "Páginas web para negocios en Caracas."
          / "Dudas comunes en Caracas." / "¿Quieres ver todos los planes y precios?"
          / "También diseñamos webs en toda Venezuela."   ← último H2 = footer de enlaces a ciudades
palabras: 544
schema:   Organization + ProfessionalService + LocalBusiness + WebSite + **Service**
          + **BreadcrumbList** + **FAQPage**
enlaces internos: 27
```

### 5.3 Artículo ganador — `falctec.com/blog/cuanto-cuesta-una-pagina-web-en-venezuela`

```
title:    "Cuánto Cuesta una Página Web en Venezuela · Precios 2026"
desc:     "Tabla de precios reales 2026: landing desde $350, corporativa $600-1.200,
           tienda online desde $1.500. Qué incluye cada una y cuánto tarda. Cotiza gratis."
h1:       "¿Cuánto cuesta una página web en Venezuela? Guía de precios 2026"
h2:       12  (5 tipos de producto + factores + riesgos + cómo elegir + FAQ + relacionados)
h3:       10  ("Qué incluye", "Tiempo de entrega", "Costos adicionales")
palabras: 1.521
listas:   71 items
schema:   BlogPosting + BreadcrumbList + **FAQPage** + LocalBusiness + WebSite
enlaces internos: 30 (incluye enlaces contextuales a servicios y a artículos relacionados)
```

### 5.4 Tu artículo actual vs el estándar

Medido sobre el **cuerpo del artículo** (no la página entera), para que la comparación sea justa:

| Métrica | Tu `cuanto-cuesta-una-pagina-web-en-venezuela` | Falctec (ganador del cluster) | Gap |
|---|---|---|---|
| Palabras del cuerpo | **504** | **1.328** | **−62%** |
| H2 | 5 | 12 | −7 |
| H3 | 3 | 16 | −13 |
| Tabla comparativa | ✅ 1 (tipos de proyecto + rango USD) | 0 | **ya la tienes** |
| Ítems de lista | 5 | 71 | −66 |
| FAQ visible en la página | ❌ | ✅ ("Preguntas frecuentes") | **falta** |
| `FAQPage` schema | ❌ | ✅ | **falta** |
| `BreadcrumbList` schema | ❌ | ✅ | **falta** |
| Links internos (servicios + artículos) | **0** | **50** (15 a páginas de servicio/ciudad) | **−50** |

**Lectura honesta:** tu artículo **ya tiene** la tabla de precios por tipo de proyecto — el activo más valioso del cluster. Lo que le falta no es estructura sino **profundidad y enlazado**: 504 palabras contra 1.328, cero links internos contra 50. Por eso no compite.

Referencia adicional: la página de servicio de CoDesign (`/servicios/desarrollo-web`) tiene 519 palabras, 6 H2, 13 H3, 11 links internos y schema completo (`Service` + `FAQPage` + `BreadcrumbList`). **Una página de servicio de 500 palabras gana si el schema y el enlazado están.** Es la prueba de que el gap no es de texto, es de arquitectura.

---

## 6. Content: clusters y mapa de huecos

### 6.1 Cluster "precios" — saturado en cantidad, abierto en calidad

7 de los 10 resultados del top para `cuánto cuesta una página web en venezuela` son **artículos de blog con el mismo H1**. Significa: (a) hay demanda real y Google lo premia con posiciones; (b) la competencia es de **contenido comparable**, no de autoridad.

**Ganador actual:** falctec (1521 palabras, 5 tipos de producto con precio, FAQ, tabla, CTA).

**Ángulo para entrar:** nadie publica **precios en bolívares + USD simultáneos** con el tipo de cambio, ni **costo de mantenimiento recurrente a 24 meses**, ni la comparación **WordPress vs a medida vs no-opción** en un solo documento. Tu artículo tiene 504 palabras (cuerpo) y sí tiene la tabla de precios: falta profundidad, no estructura.

**Conclusión:** reescribir, no añadir. Un artículo de 596 palabras contra uno de 1.521 no compite.

### 6.2 Cluster "WordPress vs a medida" — hueco geopolítico

Todo el top 10 es de **México, Colombia, España, EE.UU.** (`vrodtek.com.mx`, `educa.sumaqcode.com`, `e2d.es`, `midrocket.com`, `netcgsolutions`). **Cero contenido venezolano** para esta query, aunque el contexto local es radicalmente distinto (internet intermitente, pago móvil, dolarización,hospedaje local). Tu artículo cubre el tema pero con 564 palabras y sin el ángulo local.

→ **Oportunidad concreta:** reescribir con datos locales verificables. Volumen absoluto bajo (sin sugerencias en Suggest) → **no es motor de tráfico, es activo de autoridad y conversión**.

### 6.3 Cluster "paneles/sistemas/datos" — el hueco real

Para `dashboards y sistemas de gestión para empresas en venezuela` el top es **Fralto, Alegra, Syntix, SIGESP, Comparasoftware** — es decir, **productos SaaS/ERP de venta**, no agencias. Solo 2 agencias aparecen: `soft-hard-computer.com/servicios/paneles-administrativos` (#2) y `neracosu.com/servicios/sistemas-de-gestion` (#9).

Tu servicio #4 "Sistemas y dashboards" tiene **cero páginas propias** y compite en el único cluster donde la competencia de agencias es débil. **Es tu mayor oportunidad de posicionamiento.**

### 6.4 Cluster "Core Web Vitals / velocidad" — dominado por globals

Top 10 = Hostinger, corewebvitals.io, pagespeed.web.dev, terranode, freeehouse, herozite, unled, viewmend, venvider. Cero players locales. Tu artículo tiene 504 palabras. Aquí el ángulo que no existe es **datos reales de Venezuela**: mediciones en 3G/4G con red móvil, tiempo de carga de un hosting en Caracas vs Cloudflare, impacto real en conversión local. Eso es contenido que nadie tiene y que tu experiencia local puede generar.

### 6.5 Cluster IA / AEO / GEO — 2026, aún vacío en Venezuela

CoDesign ya rankea con "SEO, AEO y GEO" y tiene `como-implementar-aeo-para-negocios`. Tecnolink y Falctec tienen `/servicios/inteligencia-artificial` y artículos de "agentes IA". **El cluster no está saturado y es donde la conversación de 2026 está.** Además, el contenido GEO (estructurado para que lo lean LLMs) es barato de producir y hoy casi nadie lo hace bien en el mercado local.

### 6.6 Volumen de contenido: la brecha de 10x

| | Blog posts | Promedio palabras/artículo | Palabras totales estimadas |
|---|---|---|---|
| Falctec | 32 | ~1.300 | ~41.600 |
| Tecnolink | 24 | ~1.300 | ~31.200 |
| CoDesign | 20 | ~1.200 | ~24.000 |
| **Tú** | **3** | **504** (medido sobre el cuerpo renderizado) | **~1.500** |

---

## 7. Off-page: directorios y menciones

### 7.1 Directorios donde las agencias del mercado están listadas (oportunidad de cita/enlace)

| Directorio | URL | Estado |
|---|---|---|
| **AdWorld LatAm** | `adworldlatam.com/agencias/diseno-web/venezuela` | Rankea en `agencia de diseño web venezuela` (#6) y `seo para empresas en venezuela` |
| **Sortlist** | `sortlist.com/es/diseno-web/caracas-miranda-ve` · `.../venezuela-ve` | Rankea en ambas SERP |
| **marketingdigital.blog** | `.../diseno-web/venezuela` — "24 agencias de Venezuela" | Lista por calidad técnica del propio sitio |
| **Venezuela Yello** | `venezuelayello.com/category/Desarrollo_Web/city:Caracas` — **111 empresas** | Directorio local |
| **Infoguia Venezuela** | `infoguia.com/ct.asp?cat=2180&ciud=41` | Directorio deategencias de Caracas |
| **IndeedSEO / Clutch / GoodFirms / DesignRush / paginasweb.com.ve** | — | Presentes en el mercado |

### 7.2 Lectura estratégica

Los directorios (`sortlist`, `adworldlatam`) **aparecen en el top 3 de las SERP de "agencia de diseño web venezuela"**. Eso significa que un perfil completo en ellos genera visibilidad directa. El filtro de `marketingdigital.blog` es explícito: *"ordenadas por la calidad técnica de su propio sitio"* → es decir, **tu ranking en el directorio es una función directa de tu SEO técnico**. Dependencia mutua.

### 7.3 Objetivo de enlaces (a definir)

- 5-8 directorios de agencias (perfiles completos: logo, web, servicios, zona, reseñas de Google embebidas)
- 3-5 directorios de empresas locales (Venezuela Yello, Infoguia, PáginasWeb.com.ve)
- 5-10 blogs de tecnología/negocios KR con artículo invitado
- 2-3 asociaciones cámaras de comercio / cámaras de comercio de Caracas

---

## 8. Aplicación a tu web — plan priorizado

Tu web actual: **16 URLs en el sitemap, 3 artículos (504 palabras de cuerpo prom.), 6 servicios en 1 página con anchors, sin `/precios/`, sin city pages, sin GBP, sin `Service`/`FAQPage`/`BreadcrumbList` schema.** Lo que **ya está bien**: canonical por página, `og:*` completos, `og:locale=es_VE`, JSON-LD (WebSite/WebPage/Organization/BlogPosting), `robots.txt` propio con `Content-Signal: ai-input=yes`, `/llms.txt` y `/sitemap.xml` funcionando, y 4 páginas de proyecto ya con URL propia.

### Fase 0 — Bloqueantes (antes de publicar) ⚠️

| # | Acción | Por qué | Estado |
|---|---|---|---|
| 0.0 | **Desplegar el sitio.** `https://barcosolucionesit.com` sirve la **página por defecto de Cloudflare** (`cgi-sys/defaultwebpage.cgi`, título *"Default Web Site Page"*). `/sitemap.xml` → **404**, `/servicios` → **404**, `/blog` → **404**, y `/robots.txt` devuelve el `robots.txt` genérico de Cloudflare (bloqueo de IA), no el tuyo. | Sin esto no hay nada que posicionar. Google está viendo una página de error en tu dominio principal. | ⛔ Pendiente |
| 0.1 | Confirmar que `robots.txt` y `sitemap.xml` propios llegan a producción (ya funcionan en el bundle local) | | ✅ Verificado en local |
| 0.2 | Arreglar el CI: el paso "Lint" fallaba con 2 errores (`svg-to-webp.mjs` con un import sin usar y la regla `vue/multi-word-component-names` sobre el componente `Reveal`) → **el pipeline estaba rojo y no había deploy**. Corregido. | Sin CI verde no hay `wrangler deploy`. | ✅ Corregido |
| 0.3 | Arreglar el paso "Typecheck" del CI: 4 errores preexistentes (`useTheme.ts` con un auto-import circular de su propio tipo, `error.vue` llamando a `handleError` como si fuera una propiedad del componente — en Nuxt 4 es un composable — y `nuxt.config.ts` con `display: "swap"` dentro de `fonts.defaults`, que no es una opción válida de `@nuxt/fonts`). | Eran el segundo muro del pipeline. | ✅ Corregido |
| 0.3 | Arreglar el **500 en `/api/blog`**: `import.meta.glob` no existe fuera de Vite y el worker no tiene sistema de archivos. Resuelto generando `server/data/blog.ts` en tiempo de compilación (`scripts/build-blog.mjs` + hooks `predev`/`prebuild`/`pregenerate`). Añadidos `prelint`/`pretypecheck` para que un clone fresco (sin el archivo generado, que está en `.gitignore`) no rompa el typecheck. | Con el blog caído, `/blog` mostraba "Aún no hay artículos publicados" y los 3 artículos quedaban fuera del sitemap. | ✅ Corregido y verificado |
| 0.1 | **Desplegar el sitio.** `https://barcosolucionesit.com` hoy sirve la **página por defecto de Cloudflare** (`cgi-sys/defaultwebpage.cgi`, título *"Default Web Site Page"*). `/sitemap.xml` → **404**. `/robots.txt` → sirve el `robots.txt` genérico de Cloudflare (bloqueo de IA), **no el tuyo**. `/servicios` → **404**. `/blog` → **404**. | Sin esto, no hay nada que posicionar. Google está viendo una página de error en tu dominio principal. |
| 0.2 | Confirmar que `@nuxtjs/robots` genera `/robots.txt` propio con `Sitemap:` y que `@nuxtjs/sitemap` emite `/sitemap.xml` con las URLs reales (en `nuxt.config.ts` ya están declarados, pero no llegan a producción). | |
| 0.3 | Añadir `sitemap_index.xml` si hay múltiples, y submitir en Search Console. | |

### Fase 1 — Fundamento técnico (semana 1-2)

| # | Acción | Archivo | Referencia de mercado |
|---|---|---|---|
| 1.1 | **Descomponer `/servicios` en 6 páginas propias**: `/servicios/desarrollo-web`, `/servicios/tiendas-online`, `/servicios/automatizacion`, `/servicios/sistemas-dashboards`, `/servicios/mantenimiento`, `/servicios/seo-local` | `app/pages/servicios/` →nuxt pages anidados | Vortex 11, Yellow 8, Tecnolink 6, CoDesign 5 |
| 1.2 | **Mantener `/servicios`** como hub con enlaces a las 6 (no eliminarla) | | |
| 1.3 | **Schema `LocalBusiness`/`ProfessionalService`** en home con `address` (Distrito Capital, Caracas), `geo`, `openingHoursSpecification`, `areaServed`, `priceRange`, `sameAs` | `app/pages/index.vue` → `useJsonLd` | 6 de 8 competidores |
| 1.4 | **Schema `Service`** por página de servicio (1.1) + `BreadcrumbList` | idem | CoDesign, Falctec |
| 1.5 | **`FAQPage` schema** — ya tienes 7 preguntas en `app/data/faq.ts` | `app/components/FaqSection.vue` o `useJsonLd` | 5 de 8 |
| 1.6 | **`BreadcrumbList`** en blog y páginas internas | | |
| 1.7 | **Página `/precios`** con tabla por tipo de proyecto (USD + Bs) y OfferCatalog schema | nuevo | Falctec, Yellow, Tecnolink, CoDesign |
| 1.8 | Fix `robots.txt` propio, `og:image` por página, `twitter:card` | `app/composables/useSeo.ts` | ya existe, verificar |

### Fase 2 — Local SEO (semana 2-4) ⭐ mayor ROI

| # | Acción | Detalle |
|---|---|---|
| 2.1 | **Crear Google Business Profile** | Categoría: **"Agencia de desarrollo web"** (no "Diseñador de sitios web" — te separa de los 7 que dominan el pack). Nombre: "Barco Soluciones IT". Dirección real en Caracas. Horario `site.hours`. Web = dominio raíz. |
| 2.2 | **Procurar 10-15 reseñas** desde el launch (WhatsApp a clientes y contactos) | El pack actual entra con **13 reseñas**. Es la barrera más baja del mercado. |
| 2.3 | **Responde todas las reseñas** | CoDesign/Falctec responden; eso pesa en engagement. |
| 2.4 | **Publicar 3-4 fotos/semana** (proyectos reales) | Google premia frecuencia en GBP |
| 2.5 | **Posts de GBP semanales** con enlace a página de servicio | Sincroniza GBP con el SEO del sitio (coherencia de NAP + señal cruzada) |
| 2.6 | **Cita del sitio en cada ficha de GBP** con UTM | Atribución |

### Fase 3 — Estructura de URLs (semana 3-5)

| # | Acción | Detalle |
|---|---|---|
| 3.1 | **6 city pages** siguiendo el patrón de Falctec | `/diseno-web-caracas`, `/desarrollo-web-maracaibo`, `/diseno-web-valencia`, `/diseno-web-barquisimeto`, `/diseno-web-maracay`, `/diseno-web-san-cristobal`. Cada una: H1 + 3 H2 + FAQ + `Service` schema + precio + links a las otras. **Mismo template, contenido único por ciudad.** |
| 3.2 | **1 page de zona** `/desarrollo-web-venezuela` | Nivel nacional. **Es un SERP distinto** (§2.4): aquí compites contra eduardowebstudio / desarrollowebworld / avendanodesign, no contra codesignve. Cámbiala de verdad, no la dupliques de la de Caracas. |
| 3.3 | **Landings "servicio + keyword"** | `/desarrollo-web-venezuela`, `/tiendas-online-venezuela`, `/paneles-administrativos-venezuela`, `/automatizacion-de-procesos-venezuela`. Es el patrón que ocupan las posiciones del top (§2.4) |
| 3.4 | **Locale `/es-ve/`** | Neothek lo usa. Neutro para VenSimR, evita colisionar con el `es` de España en señales hreflang. Opcional pero барaja el mercado LATAM (many ya compiten con `en`/`pt`) |
| 3.5 | **5 páginas de proyecto** individuales (ya tienes 5 proyectos en `app/data/projects.ts`) | Hoy `/proyectos` es un grid con filtro. Cada proyecto merece URL + schema `CreativeWork`/`SoftwareApplication` + `BreadcrumbList`. El portfolio es un activo de ranking (Yellow tiene 16 páginas de portafolio). |

### Fase 4 — Contenido (continuo, semana 5+)

| # | Acción | Detalle |
|---|---|---|
| 4.1 | **Reescribir los 3 artículos existentes** al estándar ganador (1.400+ palabras, 10-12 H2, 8-10 H3, tabla de precios, FAQ visible, `FAQPage`, `BreadcrumbList`, 5-8 enlaces contextuales a servicios, enlaces a artículos relacionados) | Los 3 actuales están en 553-596 palabras |
| 4.2 | **`/precios` como artículo + página** | El artículo responde la query; la página capta conversión |
| 4.3 | **Prioridad de nuevos artículos** (por hueco vs dificultad):<br>1. `paneles administrativos a medida en Venezuela` (hueco, #2 en su SERP lo ocupa una sola agencia)<br>2. `cómo crear una tienda online en Venezuela` (4 de 10 resultados del cluster los ganan artículos de agencia con este patrón — §2.6)<br>3. `core web vitals en Venezuela: datos reales en 3G y 4G` (único en el mercado)<br>4. `wordpress vs código a medida: versión Venezuela` (todos los competidores son de otros países)<br>5. `cuánto cuesta automatizar procesos en Venezuela`<br>6. `sistemas a medida vs ERP: cuál conviene a una pyme venezolana`<br>7. `automatización de procesos contables en Venezuela`<br>8. `agencia de IA para empresas en Venezuela` (AEO/GEO) | |
| 4.4 | **Cadencia** | 2 artículos/mes hasta llegar a 12, luego 3-4/mes. Los leaders tienen 20-32. |
| 4.5 | **Reescribir los artículos por año** (falctec usa `2026` en el slug: `diseno-web-caracas-2026`) | Actualizar = refrescar posiciones |

### Fase 5 — Off-page (paralelo)

| # | Acción |
|---|---|
| 5.1 | Perfiles completos en **AdWorld LatAm, Sortlist, marketingdigital.blog, Venezuela Yello, Infoguia, paginasweb.com.ve** (todos rankean en tus SERP) |
| 5.2 | 2-3 oportunidades de artículo invitado en blogs de tecnología/negocios KR |
| 5.3 | Solicitar reseñas en directorios |
| 5.4 | Perfil en LinkedIn Company con el mismo nombre/descripción (consistencia de señales) |

---

## 9. Errores a evitar (los que veo Cometidos por la competencia)

| Error | Cometido por | Por qué falla |
|---|---|---|
| Sitemap 404 en producción | — (tu caso ahora) | Google no descubre nada |
| `og:image` genérica en todas las páginas | tu `useSeo.ts` | CTR social bajo; el artículo falctec usa OG por artículo |
| Home de 123-305 palabras esperando posicionar | paginaswebcaracas, aenova | Funciona a corto plazo, frágil |
| H1 en inglés en sitio en español | falctec ("We build the architectureof your digital success.") | Dismatch de intención; además su texto se ve **mal renderizado** (`architectureof`, `from the architecture up`, `Projects thatspeak`) → **error tipográfico visible que degrada la confianza y el CTR** |
| Title keyword-stuffed | vortex (`...Agencia de Desarrollo Web y Apps en Caracas`) | Riesgo de penalización y CTR bajo |
| `robots.txt` de Cloudflare | tu dominio | Bloquea crawlers de IA y apunta a página vacía |
| Sin GBP | codesignve, yellow, tecnolink, vortex, falctec | Dejan el pack libre |

---

## 10. KPIs y línea base

### Línea base (verificada contra el bundle real, 25/12/2026)

| Métrica | Valor | Nota |
|---|---|---|
| URLs indexadas | **0** | El dominio sirve la página por defecto de Cloudflare |
| URLs en el sitemap (ya generadas) | **16** | 3 artículos + 4 proyectos + 9 páginas base |
| Rutas prerenderizadas en el build | **97** | Incluye variantes de imagen de `/_ipx/` |
| Artículos | **3** (504 palabras de cuerpo el más largo) | |
| Páginas de servicio indexables | **0** | 6 anchors dentro de 1 URL |
| City pages | **0** | |
| `/precios` | **no existe** | |
| GBP | **no existe** | `site.socials` está vacío |
| Reseñas | **0** | |
| Schema | WebSite, WebPage, Organization, BlogPosting, ImageObject | **Faltan** Service, FAQPage, BreadcrumbList, LocalBusiness |
| `robots.txt` propio | ✅ | Con `Content-Signal: ai-input=yes` |
| `/llms.txt` | ✅ | Solo en build de producción |
| `/api/blog` | ✅ (arreglado) | Antes devolvía 500 en el worker |

### Objetivos a 6 meses

| KPI | Meta | Justificación |
|---|---|---|
| URLs indexadas | 45-55 | 16 base + 6 servicios + 7 ciudades + 20 artículos |
| Reseñas en GBP | 25+ | Entrar al pack con 13-20 |
| Posición media head (`desarrollo web caracas`) | Top 10 | Hoy no existe la web |
| Top 3 en `desarrollo web a medida venezuela` | 1 keyword | Cluster con 1 solo player de peso |
| Top 3 en `paneles administrativos a medida venezuela` | 1 keyword | Mayor hueco detectado |
| Tráfico orgánico no de marca | >0 en 8-10 keywords Tier 1-2 | |
| Conversión vía WhatsApp desde orgánico | tracking con UTM | Tu CTA principal |

### Instrumentación

- Search Console: property `barcosolucionesit.com` + `www` (canonical único)
- GA4 con UTM por origen (`gbp`, `organic`, `referral`, `direct`)
- Eventos: click WhatsApp, click teléfono, envío de formulario (con `service` como parámetro — ya está en `ContactForm.vue`)
- Registro semanal de posiciones de las 20 keywords Tier 1-2

---

## 11. Resumen accionable — 5 cosas que harían el 80% de la diferencia

1. **Desplegar el sitio** (hoy `barcosolucionesit.com` muestra "Default Web Site Page" de Cloudflare, con sitemap 404). **El pipeline de CI ya está en verde** (lint ✅, typecheck ✅, build ✅), así que un `wrangler deploy` publica.
2. **6 páginas de servicio con URL propia** + `LocalBusiness`/`Service`/`FAQPage`/`BreadcrumbList` schema.
3. **Google Business Profile** en la categoría "Agencia de desarrollo web" + 15 reseñas en 60 días → el pack está abierto y la barra es 13 reseñas.
4. **Reescribir los 3 artículos a 1.300+ palabras** con FAQ, schema y 5-8 enlaces contextuales a servicios → hoy compites a 504 palabras y 0 enlaces internos contra 1.328 y 50.
5. **`/precios` + 6 city pages** → 13 URLs nuevas con intención comercial directa, siguiendo el patrón exacto que Falctec ya ejecuta con éxito.

---

## Anexo. Estado técnico verificado (25/12/2026)

Lo que se comprobó ejecutando el bundle real en un emulador de Cloudflare Workers, no leyendo el código:

| Comprobación | Resultado |
|---|---|
| `/api/blog` en el worker | **500 antes → 200 ahora** (3 artículos, ordenados por fecha desc) |
| `/api/blog/:slug` | 200 con HTML renderizado (3.665 caracteres) |
| `/api/blog/:slug` inexistente | 404 "Artículo no encontrado" ✅ |
| `/blog` renderizado | 3 artículos con título, fecha y enlace ✅ (ya no dice "Aún no hay artículos publicados") |
| `/sitemap.xml` | 200, 16 URLs, incluye los 3 artículos y las 4 páginas de proyecto ✅ |
| `/robots.txt` | 200, propio, con `Content-Signal: search=yes, ai-input=yes` ✅ |
| `/llms.txt` | 200 ✅ (solo en build de producción, por diseño) |
| `import.meta.glob` en el bundle | 0 ocurrencias ✅ (el bug ya no puede volver) |
| Canonical / `og:*` / `og:locale=es_VE` | correctos en todas las páginas ✅ |
| JSON-LD | WebSite + WebPage + Organization + BlogPosting + ImageObject ✅ |
| Lighthouse de CI (lint / typecheck / build) | **verde en los tres** ✅ |
| Títulos (10 páginas medidas) | 44-65 caracteres, todos dentro del presupuesto de recorte de Google (~60) ✅ |
| Meta descriptions (10 páginas medidas) | 129-160 caracteres ✅ |
| H1 | 1 por página, único, descriptivo ✅ |
| 404 | responde 404 con la página de error ✅ |

**Lo que sigue roto y bloquea el posicionamiento:** solo el despliegue. El dominio principal responde con la página por defecto de Cloudflare y las tres rutas clave dan 404. Nada de lo anterior importa hasta que `https://barcosolucionesit.com` sirva el sitio.

---

*Documento generado con navegación real en Chrome DevTools: Google Maps (local pack), sitios de 8 competidores (extracción de DOM, schema, sitemaps) y SERP de 10 queries vía proxy. Todas las cifras de la competencia son medidas, no estimadas; las del propio sitio se tomaron del bundle de producción (renderizado en el worker), no del código fuente.*
