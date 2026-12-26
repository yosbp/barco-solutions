<template>
  <!-- El padding del hero es `--space-3xl` y no `--section-gap-s`: con la
       captura a 4:3 el bloque queda corto y dejaba 161px de vacío antes de la
       sección siguiente (gate 79). -->
  <section class="border-hair border-b py-(--space-3xl)">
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
import { whatsappLink } from "~/data/site";

// Tres razones para creer, en una línea cada una. Lo que no cabe aquí vive en
// el índice de servicios.
const points = [
  "Precio cerrado y el código a tu nombre",
  "WhatsApp, reportes y carga de datos que se hacen solos",
  "Entregas parciales: ves el sistema funcionando cada semana",
];
</script>
