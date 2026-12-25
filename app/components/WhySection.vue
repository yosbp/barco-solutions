<template>
  <section class="py-(--section-gap)">
    <div class="container">
      <div class="grid gap-(--gap-columns) lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2>Por qué trabajar con nosotros</h2>
          <p class="lead mt-(--space-md)">
            Cuatro cosas que no negociamos y que se notan en el trabajo.
          </p>
        </div>

        <div class="lg:col-span-7">
          <dl>
            <div v-for="item in items" :key="item.title" class="row">
              <dt class="text-fg text-base font-medium">{{ item.title }}</dt>
              <dd class="text-dim text-sm leading-relaxed">{{ item.description }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { differentiators } from "~/data/process";

const items = differentiators;
</script>
