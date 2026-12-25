<template>
  <section id="trabajo" class="border-hair border-b py-(--section-gap)">
    <div class="container">
      <div class="grid gap-(--gap-columns) lg:grid-cols-12">
        <div class="lg:col-span-8">
          <h2>Trabajo, 2024 a 2026.</h2>
          <p class="lead mt-(--space-md)">
            Cuatro proyectos para Caracas City, el cliente con el que más
            trabajamos.
          </p>
        </div>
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
          class="chip min-h-11 cursor-pointer"
          :class="active === category.value ? 'chip--instrument' : ''"
          :aria-pressed="active === category.value"
          @click="active = category.value"
        >
          {{ category.label }}
        </button>
      </div>

      <div class="mt-(--space-xl) grid gap-(--gap-columns) sm:grid-cols-2">
        <ProjectCard
          v-for="(project, index) in filtered"
          :key="project.slug"
          :project="project"
          :lead="index === 0"
        />
      </div>

      <div class="mt-(--space-xl) flex justify-center">
        <NuxtLink
          to="/proyectos"
          class="btn whitespace-nowrap"
        >
          Ver todos los proyectos
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { projectCategories, projects } from "~/data/projects";

const active = ref<(typeof projectCategories)[number]["value"]>("all");

const filtered = computed(() =>
  active.value === "all"
    ? projects
    : projects.filter((project) => project.category === active.value),
);
</script>
