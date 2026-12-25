import { defineEventHandler, getRequestURL, sendRedirect, type H3Event } from "h3";

/**
 * LA FORMA CANÓNICA DE UNA DIRECCIÓN
 * ----------------------------------
 *
 * Una página del sitio tiene UNA dirección: la de la etiqueta canonical,
 * la del sitemap y la que recorre el rastreador.
 *
 * El router de Vue responde igual sin mirar la mayúscula ni la barra final,
 * así que estas tres direcciones contestaban con la misma página y un 200:
 *
 *   https://barcosolucionesit.com/servicios
 *   https://barcosolucionesit.com/Servicios
 *   https://barcosolucionesit.com/servicios/
 *
 * El redirect es un 301: la dirección que está mal no existe, apunta a la
 * que sí existe.
 *
 * El `Location` se escribe con la ruta sola, no con la dirección entera:
 * una `Location` relativa la resuelve el rastreador contra la dirección que
 * pidió, así que conserva el protocolo y el host que usó el visitante. Una
 * absoluta tendría que adivinar el protocolo, y detrás de un proxy la
 * adivinanza puede ser equivocada.
 *
 * LO QUE NO SE TOCA
 * ------------------
 *
 * - Los archivos del build (`/_nuxt/**`, `/_ipx/**`): el nombre del archivo
 *   lleva un hash con mayúsculas, y ponerlo en minúsculas es pedir un
 *   archivo que no existe.
 *
 * - Las direcciones que terminan en un nombre con punto (`/favicon.ico`,
 *   `/robots.txt`, `/sitemap.xml`): son archivos, no páginas.
 *
 * - Las direcciones con un signo de porcentaje: llevan un carácter escapado
 *   cuya escritura depende de la mayúscula.
 *
 * - Los métodos que no son GET ni HEAD: un formulario enviado con POST tiene
 *   que contestarse como se contestaba, no con un redirect a otra dirección.
 */
export default defineEventHandler(function canonicalRedirect(event: H3Event) {
  const method = event.method.toUpperCase();

  if (method !== "GET" && method !== "HEAD") {
    return;
  }

  const url = getRequestURL(event);
  const path = url.pathname;

  if (path.startsWith("/_nuxt") || path.startsWith("/_ipx") || path.startsWith("/__")) {
    return;
  }

  const lastSegment = path.split("/").pop() ?? "";

  if (lastSegment.includes(".") || path.includes("%")) {
    return;
  }

  // La ruta sin la barra final. La raíz del sitio es el único caso en el que
  // la barra es parte de la dirección.
  const withoutTrailingSlash = path.replace(/\/+$/, "") || "/";

  // Todas las direcciones del sitio están en minúsculas: los slugs se
  // escriben así y las páginas también.
  const canonical = withoutTrailingSlash.toLowerCase();

  if (canonical === path) {
    return;
  }

  return sendRedirect(event, `${canonical}${url.search}`, 301);
});
