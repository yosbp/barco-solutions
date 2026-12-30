<template>
  <!-- Lo que se entrega siempre. Sale de los entregables de cada servicio en
       app/data/services.ts: si un ítem no está ahí, no va aquí. -->
  <section class="border-hair border-t py-(--section-gap)">
    <div class="container">
      <div class="grid gap-(--gap-columns) lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2>Lo que va incluido en cada proyecto</h2>
          <p class="lead mt-(--space-md)">No es un extra: es parte del trabajo.</p>
        </div>

        <div class="lg:col-span-7">
          <ul class="grid gap-x-(--gap-columns) gap-y-(--space-lg) sm:grid-cols-2">
            <li
              v-for="item in items"
              :key="item"
              class="border-hair text-fg flex gap-(--space-sm) border-t pt-(--space-md) text-sm leading-relaxed"
            >
              <Check class="text-dim mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Check } from "@lucide/vue";

const items = [
  "Diseño propio, sin plantillas genéricas",
  "Dominio, hosting y SSL configurados",
  "Analítica configurada desde el día uno",
  "Un panel para editar el contenido sin tocar código",
  "Documentación y capacitación para tu equipo",
  "De 30 a 60 días de garantía según el proyecto",
];
</script>
