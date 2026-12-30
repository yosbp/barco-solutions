<template>
  <section class="bg-well border-hair border-b">
    <div class="container">
      <!-- En el teléfono cada dato es una línea: valor a la izquierda,
           etiqueta a la derecha. En tres columnas los valores se desbordan. -->
      <dl
        class="grid grid-cols-1 divide-hair divide-y sm:grid-cols-3 sm:divide-x sm:divide-y-0"
      >
        <div
          v-for="fact in stats"
          :key="fact.label"
          class="flex items-baseline justify-between gap-(--space-lg) px-(--space-lg) py-(--space-md) first:pl-0 last:pr-0 sm:block sm:py-(--space-xl)"
        >
          <dt class="reading text-[length:var(--text-display-s)] whitespace-nowrap">
            {{ fact.value }}
          </dt>
          <dd class="label sm:mt-2">{{ fact.label }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup lang="ts">
import { stats } from "~/data/process";
</script>
