<template>
  <section class="border-hair border-t py-(--section-gap)">
    <div class="container">
      <div class="grid gap-(--gap-columns) lg:grid-cols-12 lg:items-end">
        <div class="lg:col-span-7">
          <h2>Qué hacemos</h2>
          <p class="text-dim mt-(--space-lg) max-w-[46ch] text-sm leading-relaxed">
            Crear lo que falta, automatizar lo que se repite, sostener lo que ya está.
          </p>
        </div>

        <div class="lg:col-span-5 lg:text-right">
          <NuxtLink to="/servicios" class="btn whitespace-nowrap">
            Ver los servicios
          </NuxtLink>
        </div>
      </div>

      <!-- En una tabla de tres columnas, el nombre del servicio no cabe
           a 320px: en pantalla pequeña cada servicio es un bloque. -->
      <div class="mt-(--space-xl) sm:hidden">
        <div
          v-for="service in services"
          :key="service.slug"
          class="border-hair border-t py-(--space-lg) first:border-t-0"
        >
          <h3 class="text-fg">
            <NuxtLink
              :to="`/servicios#${service.slug}`"
              class="hover:text-signal transition-colors"
            >
              {{ service.title }}
            </NuxtLink>
          </h3>
          <p class="text-dim mt-2 text-sm">{{ service.short }}</p>
        </div>
      </div>

      <!-- En escritorio, la tabla agrupa los servicios por intención: el
           grupo es una fila de encabezado, no un título suelto. -->
      <table class="mt-(--space-xl) hidden w-full border-collapse sm:table">
        <caption class="visually-hidden">
          Servicios agrupados por lo que resuelven, con una línea de resultado
          por cada uno
        </caption>
        <thead>
          <tr>
            <th scope="col" class="label text-left">Servicio</th>
            <th scope="col" class="label text-left">Qué resuelve</th>
          </tr>
        </thead>
        <tbody v-for="group in groups" :key="group.id">
          <tr>
            <th
              scope="colgroup"
              colspan="2"
              class="border-hair label border-t pt-(--space-lg) pb-(--space-sm) text-left"
            >
              {{ group.label }}
            </th>
          </tr>
          <tr v-for="service in group.services" :key="service.slug" class="align-top">
            <th
              scope="row"
              class="border-hair text-fg border-t py-(--space-lg) text-left font-medium"
            >
              <NuxtLink
                :to="`/servicios#${service.slug}`"
                class="hover:text-signal transition-colors"
              >
                {{ service.title }}
              </NuxtLink>
            </th>
            <td class="border-hair text-dim border-t py-(--space-lg) text-sm">
              {{ service.short }}
            </td>
          </tr>
        </tbody>
      </table>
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
