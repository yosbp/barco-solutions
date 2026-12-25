<template>
  <!-- Qué pasa después del mensaje: la duda que frena a quien escribe. -->
  <section class="border-hair border-t py-(--section-gap)">
    <div class="container">
      <div class="grid gap-(--gap-columns) lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2>Qué pasa después de que nos escribes</h2>
          <p class="lead mt-(--space-md)">Tres pasos y un precio cerrado, sin letra pequeña.</p>
        </div>

        <div class="lg:col-span-7">
          <ol>
            <li v-for="step in steps" :key="step.number" class="row items-start">
              <div class="flex flex-col gap-2">
                <span class="measured">{{ step.number }}</span>
                <span class="text-dim text-sm">{{ step.duration }}</span>
              </div>

              <div>
                <h3 class="text-fg">{{ step.title }}</h3>
                <p class="text-dim mt-2 text-sm leading-relaxed">
                  {{ step.description }}
                </p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { processSteps } from "~/data/process";

// Solo los tres primeros: después del mensaje, hasta que empieza el trabajo.
const steps = processSteps.slice(0, 3);
</script>
