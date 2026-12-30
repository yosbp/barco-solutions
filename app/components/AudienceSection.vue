<template>
  <!-- Para quién: las cuatro situaciones de las que salen los casos de
       arriba. Cada una lleva al caso que la resuelve. -->
  <section class="border-hair border-t py-(--section-gap)">
    <div class="container">
      <div class="grid gap-(--gap-columns) lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2>Negocios que se manejan por WhatsApp y Excel</h2>
          <p class="lead mt-(--space-md)">
            El mismo patrón en los cuatro casos de arriba.
          </p>
        </div>

        <div class="lg:col-span-7">
          <div class="panels grid-cols-1 sm:grid-cols-2">
            <div
              v-for="item in items"
              :key="item.title"
              class="px-(--space-lg) py-(--space-xl)"
            >
              <h3 class="text-item text-fg">{{ item.title }}</h3>
              <p class="text-dim mt-(--space-sm) text-sm leading-relaxed">
                {{ item.text }}
              </p>
              <NuxtLink
                :to="item.to"
                class="text-dim hover:text-fg mt-(--space-md) inline-flex items-center gap-2 text-sm underline underline-offset-4"
              >
                Ver el caso
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Cada situación es una de las que ya resuelven los casos de arriba: nada
// aquí es un rubro nuevo, son los cuatro trabajos contados desde el problema.
const items = [
  {
    title: "El catálogo cambia cada día",
    text: "Lo raspamos, lo deduplicamos contra la fuente y publicamos solo.",
    to: "/proyectos/automatizacion-caracas-city",
  },
  {
    title: "Los mensajes se pierden",
    text: "Un brief al día con la hora, el público y la ruta.",
    to: "/proyectos/senales-caracas-city",
  },
  {
    title: "Los datos nadie los mira",
    text: "Un panel con visitas, clics y eventos, siempre al día.",
    to: "/proyectos/dashboard-analitico",
  },
  {
    title: "La web se quedó vieja",
    text: "Un sitio rápido, con el SEO puesto desde el primer día.",
    to: "/proyectos/caracas-city",
  },
];
</script>
