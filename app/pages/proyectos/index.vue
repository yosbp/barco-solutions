<template>
  <!-- 1 · La cabecera: qué es este índice y qué se hace aquí -->
  <section class="border-hair border-b py-(--space-4xl)">
    <div class="container">
      <div class="grid gap-(--gap-columns) lg:grid-cols-12 lg:items-center">
        <!-- El trabajo primero: la captura abre la página -->
        <figure class="panel overflow-hidden lg:col-span-7">
          <NuxtImg
            src="/img/portfolio/senales.webp"
            alt="La página de Señales con el mensaje diario: la hora de salida, la magnitud del público y la ruta"
            width="1200"
            height="800"
            sizes="sm:100vw lg:760px"
            format="webp"
            class="aspect-[3/2] w-full object-cover"
            loading="eager"
            fetchpriority="high"
          />
          <figcaption
            class="border-hair flex flex-wrap items-center justify-between gap-3 border-t px-(--space-lg) py-(--space-lg)"
          >
            <span class="label">
              Señales, el producto por suscripción que entregamos en 2026
            </span>
            <span class="measured">Laravel 12, Postgres, WhatsApp API</span>
          </figcaption>
        </figure>

        <div class="lg:col-span-5">
          <h1>El trabajo que entregamos</h1>

          <p class="lead mt-(--space-lg)">
            Sitios, automatizaciones y sistemas que ya están en producción.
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
            <a href="#indice" class="btn whitespace-nowrap">Ver el índice</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 2 · El índice: una fila por proyecto -->
  <section id="indice" class="border-hair border-t py-(--section-gap)">
    <div class="container">
      <div class="flex flex-wrap items-end justify-between gap-(--gap-columns)">
        <h2>Los cuatro proyectos</h2>
        <p class="text-dim max-w-[46ch] text-sm leading-relaxed">
          Cada proyecto incluye el contexto, lo que hicimos y lo que recibiste.
        </p>
      </div>

      <div
        class="mt-(--section-gap-s) flex flex-wrap gap-2"
        role="group"
        aria-label="Filtrar el trabajo por tipo"
      >
        <button
          v-for="category in projectCategories"
          :key="category.value"
          type="button"
          class="min-h-11 cursor-pointer px-(--space-md)"
          :class="active === category.value ? 'chip chip--instrument' : 'chip'"
          :aria-pressed="active === category.value"
          @click="active = category.value"
        >
          {{ category.label }}
        </button>
      </div>

      <ul class="mt-(--space-xl)">
        <li
          v-for="project in filtered"
          :key="project.slug"
          class="border-hair border-t py-(--space-2xl) last:border-b"
        >
          <div class="grid gap-(--gap-columns) lg:grid-cols-12 lg:items-start">
            <NuxtLink
              :to="`/proyectos/${project.slug}`"
              class="lg:col-span-3"
              tabindex="-1"
              aria-hidden="true"
            >
              <NuxtImg
                :src="project.image"
                :alt="project.imageAlt"
                width="800"
                height="600"
                sizes="sm:100vw lg:400px"
                format="webp"
                class="aspect-[4/3] w-full rounded-[10px] object-cover"
                loading="lazy"
              />
            </NuxtLink>

            <div class="lg:col-span-6">
              <h3 class="text-fg text-item">
                <NuxtLink
                  :to="`/proyectos/${project.slug}`"
                  class="hover:text-signal transition-colors"
                >
                  {{ project.title }}
                </NuxtLink>
              </h3>

              <p class="text-dim mt-3 max-w-[52ch] text-sm leading-relaxed">
                {{ project.summary }}
              </p>
            </div>

            <div class="lg:col-span-3 flex flex-col items-start gap-3">
              <span class="chip">{{ project.client }}</span>
              <span class="label">{{ categoryLabel(project.category) }}</span>
              <span class="measured">{{ project.year }}</span>
              <a
                v-if="project.url"
                :href="project.url"
                target="_blank"
                rel="noopener noreferrer"
                class="text-dim hover:text-fg mt-(--space-sm) inline-flex items-center gap-2 text-sm underline underline-offset-4"
              >
                Visitar el sitio
                <ExternalLink class="size-6 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </section>

  <!-- 3 · El registro: cada proyecto con su stack -->
  <section class="border-hair border-t py-(--section-gap-s)">
    <div class="container">
      <div class="flex flex-wrap items-end justify-between gap-(--gap-columns)">
        <h2>El registro</h2>
        <p class="text-dim max-w-[46ch] text-sm leading-relaxed">
          Los cuatro proyectos de Caracas City, con lo que lleva cada uno por
          dentro.
        </p>
      </div>

      <div class="mt-(--section-gap-s)">
        <table class="w-full border-collapse">
          <caption class="visually-hidden">
            Proyectos, tipo de trabajo, año y tecnologías de cada uno
          </caption>
          <thead>
            <tr>
              <th scope="col" class="label text-left">Proyecto</th>
              <th scope="col" class="label text-left">Año</th>
              <th scope="col" class="label hidden text-left md:table-cell">
                Tecnologías
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="project in projects" :key="project.slug" class="align-top">
              <th
                scope="row"
                class="border-hair text-fg border-t py-(--space-lg) text-left font-medium"
              >
                <NuxtLink
                  :to="`/proyectos/${project.slug}`"
                  class="hover:text-signal transition-colors"
                >
                  {{ project.title }}
                </NuxtLink>
                <span class="label mt-1 block">
                  {{ categoryLabel(project.category) }}
                </span>
              </th>
              <td class="border-hair border-t py-(--space-lg)">
                <span class="measured">{{ project.year }}</span>
              </td>
              <td class="border-hair text-dim hidden border-t py-(--space-lg) text-sm md:table-cell">
                {{ project.tags.join(", ") }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <!-- El cierre: el contacto. El aire de aquí separa el formulario del colofón. -->
  <div class="mb-(--space-4xl)">
    <ContactSection />
  </div>
</template>

<script setup lang="ts">
import { ExternalLink } from "@lucide/vue";
import { projectCategories, projects } from "~/data/projects";
import { whatsappLink } from "~/data/site";

const active = ref<(typeof projectCategories)[number]["value"]>("all");

const filtered = computed(() =>
  active.value === "all"
    ? projects
    : projects.filter((project) => project.category === active.value),
);

const categoryLabel = (value: string) =>
  projectCategories.find((category) => category.value === value)?.label ?? "";

useSeo({
  title: "Proyectos de desarrollo web | Barco Soluciones IT",
  description:
    "Muestra de proyectos de Barco Soluciones IT: sitios web corporativos, automatizaciones de procesos y dashboards de análisis de datos para empresas en Venezuela.",
  path: "/proyectos",
});
</script>

<style scoped>
/* El foco es instantáneo y siempre visible: el anillo no aparece y desaparece. */
:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

/* Un enlace también se presiona. */
a:active,
button:active {
  opacity: 0.7;
}

button:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
</style>
