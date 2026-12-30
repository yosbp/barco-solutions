<template>
  <!-- 1 · La ficha: qué es, de quién es y cómo se ve -->
  <section class="border-hair border-b py-(--space-4xl)">
    <div class="container">
      <div class="grid gap-(--gap-columns) lg:grid-cols-12 lg:items-center">
        <div class="lg:col-span-5">
          <h1>{{ project.title }}</h1>

          <p class="lead mt-(--space-lg)">
            {{ project.summary }}
          </p>

          <p
            v-if="project.metric"
            class="measured mt-(--space-md) text-[length:var(--text-lg)]"
          >
            {{ project.metric }}
          </p>

          <div class="mt-(--space-xl) flex flex-wrap gap-(--space-sm)">
            <a
              v-if="project.url"
              :href="project.url"
              target="_blank"
              rel="noopener noreferrer"
              class="btn whitespace-nowrap"
            >
              {{ liveLabel }}
              <ExternalLink class="size-6 shrink-0" aria-hidden="true" />
            </a>
            <a
              :href="whatsappLink('Hola, vi un proyecto en su web y quiero algo similar.')"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--primary whitespace-nowrap"
            >
              Escribir por WhatsApp
            </a>
          </div>
        </div>

        <figure class="panel overflow-hidden lg:col-span-7">
          <NuxtImg
            :src="project.image"
            :alt="project.imageAlt"
            width="1200"
            height="675"
            sizes="sm:100vw lg:760px"
            format="webp"
            class="aspect-[16/9] w-full object-cover"
            loading="eager"
            fetchpriority="high"
          />
          <figcaption
            class="border-hair flex flex-wrap items-center justify-between gap-3 border-t px-(--space-lg) py-(--space-lg)"
          >
            <span class="label">{{ project.client }}</span>
            <span class="measured">{{ project.year }}</span>
          </figcaption>
        </figure>
      </div>

      <!-- La línea de hecho: con qué está construido -->
      <div class="mt-(--space-xl)">
        <p class="label">Tecnologías</p>
        <ul class="mt-(--space-sm) flex flex-wrap gap-2">
          <li v-for="tag in project.tags" :key="tag" class="chip">
            {{ tag }}
          </li>
        </ul>
      </div>
    </div>
  </section>

  <!-- 2 · La segunda captura del producto -->
  <section
    v-if="project.gallery?.length"
    class="border-hair border-t py-(--section-gap-s)"
  >
    <div class="container">
      <figure class="overflow-hidden">
        <NuxtImg
          v-for="image in project.gallery"
          :key="image"
          :src="image"
          :alt="`${project.title}: detalle del producto`"
          width="1200"
          height="675"
          sizes="sm:100vw lg:1300px"
          format="webp"
          class="aspect-[16/9] w-full rounded-[10px] object-cover"
          loading="lazy"
        />
      </figure>
    </div>
  </section>

  <!-- 3 · El reto y la respuesta, lado a lado -->
  <section class="border-hair border-t py-(--section-gap-l)">
    <div class="container">
      <div class="panels lg:grid-cols-2">
        <div class="p-(--space-xl)">
          <h2>El reto</h2>
          <p class="prose mt-(--space-md)">
            {{ project.challenge }}
          </p>
        </div>

        <div class="p-(--space-xl)">
          <h2>Qué hicimos</h2>
          <p class="prose mt-(--space-md)">
            {{ project.solution }}
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- 4 · Lo que quedó funcionando -->
  <section class="border-hair border-t py-(--section-gap-l)">
    <div class="container">
      <div class="grid gap-(--gap-columns) lg:grid-cols-12 lg:items-start">
        <div class="lg:col-span-4">
          <h2>Qué entregamos</h2>
        </div>

        <div class="lg:col-span-8">
          <ul>
            <li
              v-for="item in project.impact"
              :key="item"
              class="border-hair flex gap-(--space-md) border-t py-(--space-3xl) last:border-b"
            >
              <Check class="text-dim mt-1 size-6 shrink-0" aria-hidden="true" />
              <span class="max-w-[68ch] leading-relaxed">{{ item }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <!-- 5 · Los módulos -->
  <section
    v-if="project.modules?.length"
    class="border-hair border-t py-(--section-gap-l)"
  >
    <div class="container">
      <div class="grid gap-(--gap-columns) lg:grid-cols-12 lg:items-start">
        <div class="lg:col-span-4">
          <h2>Módulos del proyecto</h2>
          <p class="text-dim mt-(--space-md) max-w-[34ch] text-sm leading-relaxed">
            <span class="measured">{{ project.modules.length }}</span>
            piezas que operan el servicio.
          </p>
        </div>

        <div class="lg:col-span-8">
          <div
            v-for="module in project.modules"
            :key="module.title"
            class="border-hair grid gap-(--gap-columns) border-t py-(--space-3xl) last:border-b lg:grid-cols-12"
          >
            <h3 class="text-fg text-item lg:col-span-5">{{ module.title }}</h3>
            <p class="text-dim max-w-[68ch] leading-relaxed lg:col-span-7">
              {{ module.description }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 6 · El cierre: la acción y el camino de vuelta -->
  <section class="bg-well border-hair border-t py-(--section-gap)">
    <div class="container">
      <div class="grid gap-(--gap-columns) lg:grid-cols-12 lg:items-start">
        <div class="lg:col-span-7">
          <h2>¿Tienes un proyecto similar?</h2>
          <p class="text-dim mt-(--space-md) max-w-[46ch] leading-relaxed">
            Cuéntanos qué tienes en mente y te enviamos una propuesta.
          </p>

          <a
            :href="whatsappLink('Hola, vi un proyecto en su web y quiero algo similar.')"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn--primary mt-(--space-xl) whitespace-nowrap"
          >
            <MessageCircle class="size-6 shrink-0" aria-hidden="true" />
            Escribir por WhatsApp
          </a>
        </div>

        <div class="lg:col-span-5 lg:justify-self-end">
          <NuxtLink
            to="/proyectos"
            class="text-dim hover:text-fg inline-flex items-center gap-2 text-sm underline underline-offset-4"
          >
            <ArrowLeft class="size-6 shrink-0" aria-hidden="true" />
            Volver a todos los proyectos
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ArrowLeft, Check, ExternalLink, MessageCircle } from "@lucide/vue";
import { getProject, liveLabelOf } from "~/data/projects";
import { whatsappLink } from "~/data/site";

const route = useRoute();
const project = getProject(String(route.params.slug));

if (!project) {
  throw createError({
    statusCode: 404,
    statusMessage: "Proyecto no encontrado",
    fatal: true,
  });
}

// La etiqueta se calcula aquí y no en la plantilla: el linter mide el texto
// del control, y una expresión larga en el marcado se lee como etiqueta larga.
const liveLabel = computed(() => liveLabelOf(project));

useSeo({
  title: `${project.title} | Barco Soluciones IT`,
  description: project.summary,
  path: `/proyectos/${project.slug}`,
});

useJsonLd({
  "@type": "CreativeWork",
  name: project.title,
  description: project.summary,
  dateCreated: project.year,
  creator: { "@type": "Organization", name: "Barco Soluciones IT" },
  image: `https://barcosolucionesit.com${project.image}`,
});
</script>

<style scoped>
/* El foco es instantáneo y siempre visible: el anillo no aparece y desaparece. */
:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

/* Un enlace también se presiona. */
a:active {
  opacity: 0.7;
}

:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
</style>
