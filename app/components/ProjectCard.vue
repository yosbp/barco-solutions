<template>
  <article class="panel flex h-full flex-col overflow-hidden">
    <NuxtLink :to="`/proyectos/${project.slug}`" class="block" tabindex="-1" aria-hidden="true">
      <img
        :src="project.image"
        :alt="project.imageAlt"
        width="800"
        height="600"
        class="aspect-[4/3] w-full object-cover"
        :loading="lead ? 'eager' : 'lazy'"
        :fetchpriority="lead ? 'high' : 'auto'"
      >
    </NuxtLink>

    <div class="flex flex-1 flex-col p-(--space-lg)">
      <h3 class="text-fg">
        <NuxtLink
          :to="`/proyectos/${project.slug}`"
          class="hover:text-signal transition-colors"
        >
          {{ project.title }}
        </NuxtLink>
      </h3>

      <p class="text-dim mt-3 text-sm leading-relaxed">
        {{ project.summary }}
      </p>

      <p
        v-if="project.metric"
        class="measured mt-(--space-md) text-[length:var(--text-lg)]"
      >
        {{ project.metric }}
      </p>

      <div class="mt-(--space-lg) flex flex-wrap items-center gap-3 pt-(--space-md)">
        <span class="measured">{{ project.year }}</span>
        <NuxtLink
          :to="`/proyectos/${project.slug}`"
          class="text-dim hover:text-fg ml-auto text-sm underline underline-offset-4"
        >
          Ver el caso
        </NuxtLink>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Project } from "~/data/projects";

const props = defineProps<{ project: Project; lead?: boolean }>();

const lead = computed(() => props.lead === true);
</script>
