<template>
  <section class="bg-well border-hair border-t py-(--section-gap)">
    <div class="container">
      <div class="grid gap-(--gap-columns) lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2>Precios y plazos</h2>
        </div>

        <div class="lg:col-span-7">
          <!-- `open` va en el <details>, no en el <summary>: con el atributo
               en el summary, la primera respuesta (la del precio) salía
               cerrada. -->
          <details
            v-for="(item, index) in items"
            :key="item.question"
            class="group"
            :open="index === 0"
          >
            <summary
              class="marker-none flex cursor-pointer list-none items-center justify-between gap-(--space-lg) border-hair border-t py-(--space-lg)"
            >
              <h3 class="text-fg group-hover:text-signal text-lg transition-colors">
                {{ item.question }}
              </h3>
              <Plus
                class="text-dim group-open:rotate-45 size-5 shrink-0 transition-transform"
                aria-hidden="true"
              />
            </summary>

            <p class="text-dim max-w-[62ch] pb-(--space-lg) text-sm leading-relaxed">
              {{ item.answer }}
            </p>
          </details>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Plus } from "@lucide/vue";
import { faq } from "~/data/faq";

const items = faq;
</script>
