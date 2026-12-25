<template>
  <div class="flex min-h-[70dvh] items-center py-(--section-gap)">
    <div class="container">
      <div class="max-w-[52ch]">
        <p class="measured">{{ error?.statusCode ?? 500 }}</p>
        <h1 class="mt-(--space-md)">{{ title }}</h1>
        <p class="lead mt-(--space-md)">
          {{ detail }}
        </p>

        <div class="mt-(--space-xl) flex flex-wrap gap-(--space-sm)">
          <button type="button" class="btn btn--primary" @click="goHome">
            Volver al inicio
          </button>
          <NuxtLink to="/contacto" class="btn">Escríbenos</NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from "#app";
import { clearError } from "#app";

const props = defineProps<{ error: NuxtError }>();

const error = computed(() => props.error);

function goHome() {
  clearError({ redirect: "/" });
}

const title = computed(() =>
  error.value?.statusCode === 404 ? "Esta página no existe" : "Algo salió mal",
);

const detail = computed(() =>
  error.value?.statusCode === 404
    ? "La dirección que buscas no está. Estas son las que sí."
    : "No pudimos cargar esta página. Intenta de nuevo en unos minutos.",
);
</script>
