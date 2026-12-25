<template>
  <section class="flex min-h-[70dvh] items-center py-(--section-gap)">
    <div class="container">
      <div class="max-w-[52ch]">
        <h1>Recibimos tu solicitud</h1>
        <p class="lead mt-(--space-md)">
          Te respondemos por correo o WhatsApp en menos de 24 horas hábiles.
        </p>

        <div class="mt-(--space-xl) flex flex-wrap gap-(--space-sm)">
          <a
            :href="whatsappLink('Hola, acabo de enviar una solicitud desde la web.')"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn--primary"
          >
            Continuar por WhatsApp
          </a>
          <NuxtLink to="/proyectos" class="btn">Ver el trabajo</NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { whatsappLink } from "~/data/site";

useSeo({
  title: "Solicitud recibida | Barco Soluciones IT",
  description:
    "Recibimos tu solicitud de proyecto. Te responderemos por correo o WhatsApp en menos de 24 horas hábiles.",
  path: "/gracias",
});
</script>
