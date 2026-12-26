<template>
  <!-- La pregunta por la medición. Solo aparece si hay analítica configurada
       y la persona todavía no ha contestado. -->
  <div
    v-if="visible"
    class="consent-banner fixed inset-x-0 bottom-0 z-(--z-toast) px-(--space-md) pb-(--space-md)"
  >
    <div
      class="panel mx-auto flex max-w-[1120px] flex-col gap-(--space-md) p-(--space-lg) sm:flex-row sm:items-center sm:justify-between"
    >
      <p class="max-w-[62ch] text-sm leading-relaxed">
        Usamos Google Analytics para saber qué páginas se miran y cuáles no. La medición solo
        arranca con tu visto bueno.
        <NuxtLink to="/privacidad" class="underline underline-offset-4">
          Política de privacidad
        </NuxtLink>
      </p>

      <div class="flex flex-wrap gap-(--space-sm)">
        <button type="button" class="btn btn--primary whitespace-nowrap" @click="decide('granted')">
          Aceptar
        </button>
        <button type="button" class="btn whitespace-nowrap" @click="decide('denied')">
          Solo los necesarios
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig();
const { state, ready, decide } = useConsent();

// Sin ID de medición no hay nada que preguntar, y el banner no aparece.
const enabled = computed(() => Boolean((config.public.gtag as { id?: string } | undefined)?.id));

const visible = computed(() => enabled.value && ready.value && state.value === "pending");
</script>
