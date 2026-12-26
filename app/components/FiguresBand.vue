<template>
  <section class="bg-well border-hair border-b">
    <div class="container">
      <dl class="grid grid-cols-3 divide-hair divide-x">
        <div v-for="fact in stats" :key="fact.label" class="px-(--space-lg) py-(--space-xl) first:pl-0 last:pr-0">
          <dt class="reading text-[length:var(--text-display-s)] whitespace-nowrap">
            {{ fact.value }}
          </dt>
          <dd class="label mt-2">{{ fact.label }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup lang="ts">
import { stats } from "~/data/process";
</script>
