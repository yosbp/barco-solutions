<template>
  <section class="border-hair border-b py-(--section-gap-s)">
    <div class="container">
      <div class="grid gap-(--gap-columns) lg:grid-cols-12 lg:items-center">
        <div class="lg:col-span-6">
          <h1>Tu web puede trabajar por ti</h1>

          <p class="lead mt-(--space-lg)">
            Construimos sitios web, tiendas online y automatizaciones para
            empresas en Venezuela.
          </p>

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
            src="/img/portfolio/caracascity.webp"
            alt="La portada de Caracas City, construida por Barco Soluciones IT"
            width="1200"
            height="900"
            class="aspect-[7/6] w-full object-cover object-top"
            loading="eager"
            fetchpriority="high"
          >
          <figcaption
            class="border-hair flex flex-wrap items-center justify-between gap-3 border-t px-(--space-lg) py-(--space-md)"
          >
            <span class="label">
              Caracas City, la portada que entregamos en 2026
            </span>
            <span class="measured">Nuxt, Tailwind, Workers</span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { whatsappLink } from "~/data/site";
</script>
