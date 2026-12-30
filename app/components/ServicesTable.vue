<template>
  <section class="border-hair border-t py-(--section-gap)">
    <div class="container">
      <div class="grid gap-(--gap-columns) lg:grid-cols-12 lg:items-end">
        <div class="lg:col-span-7">
          <h2>Qué hacemos</h2>
          <p class="text-dim mt-(--space-lg) max-w-[46ch] text-sm leading-relaxed">
            Elige lo que te falta: crear, automatizar o mantener.
          </p>
        </div>

        <div class="lg:col-span-5 lg:text-right">
          <NuxtLink to="/servicios" class="btn whitespace-nowrap">
            Ver los servicios
          </NuxtLink>
        </div>
      </div>

      <!-- Tres columnas, una por intención: el verbo arriba y los servicios
           debajo, cada uno con su línea de resultado y su enlace. En el
           teléfono las columnas se apilan y la agrupación se mantiene. -->
      <div
        class="mt-(--space-2xl) grid gap-x-(--gap-columns) gap-y-(--space-2xl) lg:grid-cols-3"
      >
        <div v-for="group in groups" :key="group.id">
          <h3 class="text-item text-fg">{{ group.label }}</h3>
          <p class="text-dim mt-(--space-2xs) max-w-[34ch] text-sm leading-relaxed">
            {{ group.line }}
          </p>

          <ul class="border-hair mt-(--space-lg) border-t">
            <li v-for="service in group.services" :key="service.slug">
              <NuxtLink
                :to="`/servicios#${service.slug}`"
                class="border-hair hover:bg-well block border-b px-(--space-xs) py-(--space-md) transition-colors"
              >
                <span class="text-fg block font-medium">{{ service.title }}</span>
                <span class="text-dim mt-1 block text-sm leading-relaxed">
                  {{ service.short }}
                </span>
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { serviceGroups, services } from "~/data/services";

const groups = computed(() =>
  serviceGroups.map((group) => ({
    ...group,
    services: services.filter((service) => service.group === group.id),
  })),
);
</script>
