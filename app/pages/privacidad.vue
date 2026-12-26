<template>
  <section class="py-(--section-gap)">
    <div class="container">
      <div class="max-w-[68ch]">
        <h1>Política de privacidad</h1>
        <p class="label mt-(--space-md)">Última actualización: enero de 2026</p>

        <div class="prose mt-(--space-xl)">
          <p>
            Esta política explica qué datos recopilamos en
            <strong>barcosolucionesit.com</strong>, para qué los usamos y cómo puedes ejercer tus
            derechos. Al enviarnos un formulario aceptas lo que se describe aquí.
          </p>

          <h2>Qué datos recogemos</h2>
          <ul>
            <li>
              <strong>Los que nos das:</strong> nombre, correo electrónico, teléfono (opcional) y el
              contenido de tu consulta.
            </li>
            <li>
              <strong>Los técnicos:</strong> tipo de navegador, páginas visitadas y datos agregados
              anónimos de uso, mediante analítica propia que solo arranca si la aceptas.
            </li>
          </ul>

          <h2>Para qué los usamos</h2>
          <ul>
            <li>Responder tu solicitud y preparar una propuesta.</li>
            <li>Mantener la comunicación comercial que nos pidas.</li>
            <li>Mejorar el sitio y sus contenidos.</li>
          </ul>
          <p>No vendemos ni cedemos tus datos a terceros con fines comerciales.</p>

          <h2>Base legal y conservación</h2>
          <p>
            Procesamos los datos con tu consentimiento y, cuando aplica, para dar cumplimiento a
            obligaciones legales. Conservamos los datos de la solicitud mientras dure la relación
            comercial y, tras finalizar, por un plazo máximo de doce meses.
          </p>

          <h2>Tus derechos</h2>
          <p>
            Puedes solicitar acceso, rectificación, supresión, limitación u oposición escribiendo a
            <a :href="`mailto:${site.email}`">{{ site.email }}</a>. Respondemos en un plazo
            razonable.
          </p>

          <h2>Cookies y analítica</h2>
          <p>
            El sitio no utiliza cookies publicitarias ni de seguimiento entre sitios. Medimos las
            visitas con Google Analytics 4, que nos dice qué páginas se miran y cómo se llega a
            ellas.
          </p>
          <p>
            La analítica solo arranca si aceptas. Hasta que decidas, Google recibe pings sin
            identificar y sin escribir cookies. Si aceptas, se guarda un identificador para saber
            qué páginas se repiten y cuáles no: no usamos esa información para publicidad ni la
            cedemos a terceros. Puedes cambiar tu decisión cuando quieras, desde el enlace
            «Preferencias de cookies» del pie de página.
          </p>
          <p>
            Además guardamos en tu navegador el tema claro u oscuro que elegiste, para que la página
            se vea igual al recargarla. Eso no sale de tu equipo.
          </p>

          <h2>Cambios</h2>
          <p>
            Actualizaremos esta política cuando cambien los datos que tratamos o la forma en que lo
            hacemos.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { site } from "~/data/site";

useSeo({
  title: "Política de privacidad | Barco Soluciones IT",
  description:
    "Cómo tratamos los datos personales que nos envías a través de barcosolucionesit.com: qué recogemos, para qué y cómo ejercer tus derechos.",
  path: "/privacidad",
});
</script>
