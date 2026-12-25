<template>
  <header
    class="border-hair bg-ground/95 border-b backdrop-blur-sm sticky top-0 z-(--z-sticky-nav)"
  >
    <div class="container flex h-16 items-center gap-6">
      <NuxtLink to="/" aria-label="Barco Soluciones IT, inicio" class="shrink-0">
        <SiteLogo class="h-7 w-auto lg:h-8" />
      </NuxtLink>

      <nav class="hidden lg:block" aria-label="Navegación principal">
        <ul class="flex items-center gap-1">
          <li v-for="item in navigation" :key="item.to">
            <NuxtLink
              :to="item.to"
              class="text-dim hover:text-fg hover:bg-panel rounded-[6px] px-3 py-2 text-sm font-medium transition-colors"
              :class="isActive(item.to) ? 'text-fg bg-panel' : ''"
              :aria-current="isActive(item.to) ? 'page' : undefined"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="ml-auto flex items-center gap-2">
        <ThemeToggle />

        <a
          :href="whatsappLink('Hola, quiero cotizar un proyecto para mi empresa.')"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--primary hidden lg:inline-flex"
        >
          Cotizar
        </a>

        <button
          type="button"
          class="border-hair bg-panel text-fg inline-flex size-10 items-center justify-center rounded-[6px] border lg:hidden"
          aria-label="Abrir menú"
          :aria-expanded="menuOpen"
          aria-controls="menu-movil"
          @click="openMenu"
        >
          <Menu class="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>

    <!-- Menú móvil.
         Va al `body` con un Teleport: la cabecera lleva `backdrop-blur`, y ese
         filtro la convierte en el bloque contenedor de sus hijos
         posicionados, así que el menú se dibujaba dentro de la barra de 64px
         en vez de sobre la pantalla. -->
    <Teleport to="body">
      <div
        id="menu-movil"
        class="fixed inset-0 z-(--z-modal) lg:hidden"
        :class="menuOpen ? 'pointer-events-auto' : 'pointer-events-none'"
        :aria-hidden="!menuOpen"
      >
        <Transition
          enter-active-class="transition-opacity duration-200"
          enter-from-class="opacity-0"
          leave-active-class="transition-opacity duration-200"
          leave-to-class="opacity-0"
        >
          <div
            v-if="menuOpen"
            class="bg-ground/80 absolute inset-0"
            @click="closeMenu"
          />
        </Transition>

        <Transition
          enter-active-class="transition-transform duration-300 ease-out"
          enter-from-class="translate-x-full"
          leave-active-class="transition-transform duration-200 ease-in"
          leave-to-class="translate-x-full"
        >
          <div
            v-if="menuOpen"
            class="border-hair bg-panel fixed top-0 right-0 flex h-dvh w-[min(20rem,85vw)] flex-col border-l"
          >
            <div class="border-hair flex h-16 shrink-0 items-center justify-between border-b px-5">
              <SiteLogo class="h-6 w-auto" />
              <button
                type="button"
                class="text-dim hover:text-fg inline-flex size-10 items-center justify-center rounded-[6px]"
                aria-label="Cerrar menú"
                @click="closeMenu"
              >
                <X class="size-5" aria-hidden="true" />
              </button>
            </div>

            <nav class="flex-1 overflow-y-auto px-3 py-4" aria-label="Navegación móvil">
              <ul class="space-y-1">
                <li v-for="item in navigation" :key="item.to">
                  <NuxtLink
                    :to="item.to"
                    class="text-fg hover:bg-well flex items-center justify-between rounded-[6px] px-4 py-3 text-base font-medium"
                    @click="closeMenu"
                  >
                    {{ item.label }}
                  </NuxtLink>
                </li>
              </ul>
            </nav>

            <div class="border-hair space-y-3 border-t px-5 py-5">
              <a
                :href="whatsappLink('Hola, quiero cotizar un proyecto para mi empresa.')"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn--primary w-full"
              >
                Cotizar por WhatsApp
              </a>
              <a
                :href="`mailto:${site.email}`"
                class="text-dim hover:text-fg flex items-center justify-center gap-2 text-sm font-medium"
              >
                <Mail class="size-4" aria-hidden="true" />
                {{ site.email }}
              </a>
            </div>
          </div>
        </Transition>
      </div>
    </Teleport>
  </header>
</template>

<script setup lang="ts">
import { Mail, Menu, X } from "@lucide/vue";
import { navigation, site, whatsappLink } from "~/data/site";

const route = useRoute();
const menuOpen = ref(false);

const isActive = (to: string) =>
  to === "/" ? route.path === "/" : route.path.startsWith(to);

function openMenu() {
  menuOpen.value = true;
}

function closeMenu() {
  menuOpen.value = false;
}

watch(menuOpen, (open) => {
  if (!import.meta.client) return;
  document.body.style.overflow = open ? "hidden" : "";
});

onMounted(() => {
  const onKeydown = (event: KeyboardEvent) => {
    if (event.key === "Escape") closeMenu();
  };
  window.addEventListener("keydown", onKeydown);
  onBeforeUnmount(() => {
    window.removeEventListener("keydown", onKeydown);
    document.body.style.overflow = "";
  });
});
</script>
