<template>
  <!-- La agencia: quiénes somos y desde dónde. El padding de arriba es el
       largo (`--section-gap-l`) para que el bloque baje y no queden 180px
       vacíos antes del pliegue (gate 79). -->
  <section class="border-hair border-b pt-(--section-gap-l) pb-(--space-2xl)">
    <div class="container">
      <div class="grid gap-(--gap-columns) lg:grid-cols-12 lg:items-center">
        <div class="lg:col-span-7">
          <h1>Un equipo pequeño, sin intermediarios.</h1>

          <p class="lead mt-(--space-lg)">
            Quien te responde por WhatsApp es quien escribe el código.
          </p>

          <p class="mt-(--space-lg) max-w-[58ch] leading-relaxed">
            Barco Soluciones IT nació en Caracas para resolver un problema concreto: las empresas
            venezolanas necesitan tecnología que funcione con internet inestable y presupuestos
            ajustados. Por eso escribimos código simple y entregamos por etapas.
          </p>

          <div class="mt-(--space-xl) flex flex-wrap gap-(--space-sm)">
            <a
              :href="whatsappLink('Hola, quiero cotizar un proyecto para mi empresa.')"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--primary whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Cotizar por WhatsApp
            </a>
            <NuxtLink
              to="/proyectos"
              class="btn whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 active:translate-y-px"
            >
              Ver el trabajo
            </NuxtLink>
          </div>
        </div>

        <figure class="panel overflow-hidden lg:col-span-5">
          <NuxtImg
            src="/img/min-area4.webp"
            alt="Dos personas revisando un diagrama de flujo en una pizarra, con el código abierto en un portátil"
            width="900"
            height="640"
            fit="cover"
            sizes="sm:100vw md:80vw lg:520px"
            format="webp"
            quality="80"
            class="aspect-[4/3] w-full object-cover"
          />
        </figure>
      </div>
    </div>
  </section>

  <!-- Con qué trabajamos. -->
  <section class="border-hair border-t py-(--section-gap)">
    <div class="container">
      <div class="grid gap-(--gap-columns) lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="text-head">Con qué trabajamos</h2>
          <p class="lead mt-(--space-md)">
            El stack con el que escribimos, publicamos y damos soporte.
          </p>
          <p class="text-dim mt-(--space-md) max-w-[42ch] text-sm leading-relaxed">
            WordPress cuando tu equipo va a editar el contenido; código a medida cuando el
            proyecto pide rendimiento, integraciones o un sistema propio.
          </p>
        </div>

        <div class="lg:col-span-7">
          <ul class="grid gap-x-(--gap-columns) sm:grid-cols-2">
            <li
              v-for="tech in stack"
              :key="tech"
              class="border-hair text-fg border-t py-(--space-md) font-medium"
            >
              {{ tech }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- Lo que no negociamos. -->
  <section class="border-hair border-t pt-(--section-gap) pb-(--section-gap-l)">
    <div class="container">
      <h2 class="text-head">Cuatro cosas que no negociamos</h2>

      <div class="panels mt-(--section-gap-s) grid-cols-1 sm:grid-cols-2">
        <div
          v-for="item in differentiators"
          :key="item.title"
          class="px-(--space-lg) py-(--space-2xl)"
        >
          <h3 class="text-item text-fg">{{ item.title }}</h3>
          <p class="text-dim mt-(--space-sm) text-sm leading-relaxed">
            {{ item.description }}
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- Dónde estamos y cómo se paga. -->
  <section class="border-hair border-t pt-(--section-gap-l) pb-(--section-gap)">
    <div class="container">
      <div class="grid gap-(--gap-columns) lg:grid-cols-12">
        <div class="lg:col-span-6">
          <h2 class="text-head">Zona de cobertura</h2>
          <p class="lead mt-(--space-md)">
            Base en {{ site.location.city }}, Venezuela. Atendemos de forma remota a clientes de
            todo el país y del exterior, con reuniones por videollamada y entregas parciales para
            que veas el avance en tiempo real.
          </p>
        </div>

        <div class="lg:col-span-6">
          <div class="well p-(--space-lg)">
            <h3 class="text-item text-fg">Formas de pago</h3>
            <ul class="mt-(--space-md)">
              <li
                v-for="method in site.paymentMethods"
                :key="method"
                class="border-hair text-dim flex items-center gap-(--space-sm) border-t py-(--space-xl) text-sm"
              >
                <Check class="size-4 shrink-0" aria-hidden="true" />
                {{ method }}
              </li>
            </ul>
            <p class="text-dim mt-(--space-md) text-xs">
              Los presupuestos se cotizan y se cobran en dólares.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <ProcessIndex />
  <FaqSection />
  <ContactSection />
</template>

<script setup lang="ts">
import { Check } from "@lucide/vue";
import { differentiators } from "~/data/process";
import { site, whatsappLink } from "~/data/site";

const stack = [
  "Nuxt",
  "Vue",
  "React",
  "Node.js",
  "Tailwind CSS",
  "PostgreSQL",
  "WordPress",
  "Cloudflare",
  "Docker",
  "Resend",
];

useSeo({
  title: "Agencia de desarrollo web en Caracas | Barco Soluciones IT",
  description:
    "Conoce a Barco Soluciones IT: equipo de desarrollo web en Caracas. Código a medida, entregas por etapas y soporte en español para empresas en Venezuela.",
  path: "/nosotros",
});
</script>
