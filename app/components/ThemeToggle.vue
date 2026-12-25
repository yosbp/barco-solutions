<template>
  <button
    type="button"
    class="border-hair bg-panel text-dim hover:text-fg inline-flex size-10 items-center justify-center rounded-[6px] border transition-colors"
    :aria-label="theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro'"
    @click="toggle"
  >
    <Sun v-if="theme === 'dark'" class="size-5" aria-hidden="true" />
    <Moon v-else class="size-5" aria-hidden="true" />
  </button>
</template>

<script setup lang="ts">
import { Moon, Sun } from "@lucide/vue";

const { theme, toggle } = useTheme();
</script>
