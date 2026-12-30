<template>
  <section class="border-hair border-b py-(--section-gap-s)">
    <div class="container">
      <div class="grid gap-(--gap-columns) lg:grid-cols-12 lg:items-center">
        <div class="lg:col-span-6">
          <!-- El titular es una frase larga: con el paso de display completo
               ocupa cuatro líneas y empuja las acciones fuera del pliegue.
               `text-hero-s` es el paso de display corto del tema. -->
          <h1 class="text-hero-s">Webs que traen clientes. Sistemas que trabajan.</h1>

          <p class="lead mt-(--space-lg)">
            Sitios, tiendas y automatizaciones para empresas de Caracas y Venezuela.
          </p>

          <!-- El precio de arranque va en la primera pantalla: deja pasar al
               que va a contratar y frena al que solo está mirando. -->
          <p class="measured mt-(--space-md) text-[length:var(--text-lg)]">
            Precios desde USD {{ priceFrom.landing }}
          </p>

          <ul class="mt-(--space-lg)">
            <li
              v-for="point in points"
              :key="point"
              class="text-dim flex gap-(--space-sm) py-(--space-xs) text-sm leading-relaxed"
            >
              <Check class="mt-1 size-4 shrink-0" aria-hidden="true" />
              <span>{{ point }}</span>
            </li>
          </ul>

          <div class="mt-(--space-xl) flex flex-wrap gap-(--space-sm)">
            <a
              :href="whatsappLink('Hola, quiero cotizar un proyecto para mi empresa.')"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--primary whitespace-nowrap"
            >
              Cotizar por WhatsApp
            </a>
            <a href="#trabajo" class="btn whitespace-nowrap">Ver el trabajo</a>
          </div>

          <!-- La llamada corta: para quien todavía no sabe qué necesita. -->
          <p class="text-dim mt-(--space-md) text-sm">
            ¿No sabes qué necesitas?
            <a
              :href="whatsappLink(diagnosticMessage)"
              target="_blank"
              rel="noopener noreferrer"
              class="text-signal underline underline-offset-4"
            >
              Una llamada de 20 minutos
            </a>
          </p>
        </div>

        <figure class="panel overflow-hidden lg:col-span-6">
          <img
            src="/img/portfolio/senales.webp"
            alt="Señales, el producto de Caracas City: la página pública con la hora de salida, la magnitud del público y la ruta de cada evento"
            width="1200"
            height="900"
            class="aspect-[4/3] w-full object-cover object-top"
            loading="eager"
            fetchpriority="high"
          >
          <figcaption
            class="border-hair flex flex-wrap items-center justify-between gap-3 border-t px-(--space-lg) py-(--space-md)"
          >
            <span class="label">
              Señales, el producto por suscripción que entregamos en 2026
            </span>
            <span class="measured">Laravel 12, Postgres, WhatsApp API</span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Check } from "@lucide/vue";
import { priceFrom } from "~/data/pricing";
import { diagnosticMessage, whatsappLink } from "~/data/site";

// Tres razones para creer, en una línea cada una. Lo que no cabe aquí vive en
// el índice de servicios.
const points = [
  "Precio cerrado y el código a tu nombre",
  "WhatsApp, reportes y carga de datos que se hacen solos",
  "Entregas parciales: ves el sistema funcionando cada semana",
];
</script>
