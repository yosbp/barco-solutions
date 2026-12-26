<template>
  <footer class="border-hair border-t py-(--space-2xl)">
    <div class="container">
      <div class="grid gap-(--space-xl) lg:grid-cols-12">
        <div class="lg:col-span-5">
          <SiteLogo class="h-8 w-auto" />
          <p class="text-dim mt-(--space-md) max-w-[46ch] text-sm leading-relaxed">
            Construimos sitios, tiendas y automatizaciones a medida para empresas en Venezuela.
          </p>
        </div>

        <nav class="lg:col-span-3" aria-label="Servicios">
          <h2 class="label">Servicios</h2>
          <ul class="mt-(--space-md) space-y-2">
            <li v-for="service in services" :key="service.slug">
              <NuxtLink
                :to="`/servicios#${service.slug}`"
                class="text-dim hover:text-fg text-sm transition-colors"
              >
                {{ service.title }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <nav class="lg:col-span-2" aria-label="Empresa">
          <h2 class="label">Empresa</h2>
          <ul class="mt-(--space-md) space-y-2">
            <li v-for="item in companyLinks" :key="item.to">
              <NuxtLink :to="item.to" class="text-dim hover:text-fg text-sm transition-colors">
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <div class="lg:col-span-2">
          <h2 class="label">Contacto</h2>
          <ul class="mt-(--space-md) space-y-2">
            <li>
              <a
                :href="whatsappLink('Hola, quiero cotizar un proyecto.')"
                target="_blank"
                rel="noopener noreferrer"
                class="text-dim hover:text-fg text-sm transition-colors"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a
                :href="`mailto:${site.email}`"
                class="text-dim hover:text-fg text-sm transition-colors"
              >
                {{ site.email }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div
        class="hairline mt-(--space-2xl) flex flex-col gap-3 pt-(--space-lg) text-xs sm:flex-row sm:items-center sm:justify-between"
      >
        <p class="text-dim">© {{ year }} Barco Soluciones IT. Hecho en Caracas, Venezuela.</p>
        <nav aria-label="Legal" class="flex flex-wrap gap-(--space-md)">
          <NuxtLink
            v-for="item in legalLinks"
            :key="item.to"
            :to="item.to"
            class="text-dim hover:text-fg transition-colors"
          >
            {{ item.label }}
          </NuxtLink>
          <button
            v-if="hasAnalytics"
            type="button"
            class="text-dim hover:text-fg transition-colors"
            @click="reopen"
          >
            Preferencias de cookies
          </button>
        </nav>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { services } from "~/data/services";
import { site, whatsappLink } from "~/data/site";

const year = new Date().getFullYear();

const config = useRuntimeConfig();
const { reopen } = useConsent();

// El botón solo tiene sentido si hay algo que medir.
const hasAnalytics = computed(() =>
  Boolean((config.public.gtag as { id?: string } | undefined)?.id),
);

const companyLinks = [
  { label: "Proyectos", to: "/proyectos" },
  { label: "Nosotros", to: "/nosotros" },
  { label: "Contacto", to: "/contacto" },
];

const legalLinks = [
  { label: "Privacidad", to: "/privacidad" },
  { label: "Términos", to: "/terminos" },
];
</script>

<style scoped>
/* Un enlace también se presiona: el estado activo es parte de los ocho. */
a:active {
  opacity: 0.7;
}

:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
</style>
