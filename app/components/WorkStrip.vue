<template>
  <!-- La prueba antes de escribir: el trabajo que ya está entregado. -->
  <section class="border-hair border-t py-(--section-gap)">
    <div class="container">
      <div class="grid gap-(--gap-columns) lg:grid-cols-12 lg:items-end">
        <div class="lg:col-span-7">
          <h2>El trabajo, para que lo veas antes de escribir</h2>
          <p class="lead mt-(--space-md)">
            Tres casos reales, con lo que entregamos y cómo quedó funcionando.
          </p>
        </div>

        <div class="lg:col-span-5 lg:text-right">
          <NuxtLink to="/proyectos" class="btn whitespace-nowrap">
            Ver todos los proyectos
          </NuxtLink>
        </div>
      </div>

      <div class="mt-(--space-xl) grid gap-(--gap-columns) sm:grid-cols-2 lg:grid-cols-3">
        <ProjectCard v-for="project in featured" :key="project.slug" :project="project" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { projects } from "~/data/projects";

const featured = projects.slice(0, 3);
</script>
