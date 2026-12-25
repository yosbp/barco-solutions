<template>
  <!-- La promesa y el índice: los seis servicios, de una vez. -->
  <section class="border-hair border-b pt-(--section-gap-l) pb-(--section-gap-s)">
    <div class="container">
      <div class="grid gap-(--gap-columns) lg:grid-cols-12 lg:items-start">
        <div class="lg:col-span-7">
          <h1>Seis formas de convertir tu operación en algo que vende</h1>

          <p class="lead mt-(--space-lg)">Cada proyecto se cotiza por alcance.</p>

          <div class="mt-(--space-xl) flex flex-wrap gap-(--space-sm)">
            <a
              :href="whatsappLink('Hola, quiero cotizar un proyecto para mi empresa.')"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--primary whitespace-nowrap"
            >
              Cotizar por WhatsApp
            </a>
            <a href="#desarrollo-web" class="btn whitespace-nowrap">Ver los servicios</a>
          </div>
        </div>

        <nav aria-label="Los seis servicios" class="panel overflow-hidden lg:col-span-5">
          <p class="text-dim px-(--space-lg) py-(--space-lg) text-sm leading-relaxed">
            Aquí está qué incluye cada servicio y qué recibes al terminar.
          </p>

          <a
            v-for="service in services"
            :key="service.slug"
            :href="`#${service.slug}`"
            class="border-hair flex items-center gap-(--space-md) border-t px-(--space-lg) py-(--space-lg) transition-colors hover:bg-well focus-visible:bg-well active:bg-panel"
          >
            <component
              :is="icon(service.icon)"
              class="text-dim size-6 shrink-0"
              aria-hidden="true"
            />
            <span class="text-fg font-medium">{{ service.title }}</span>
          </a>
        </nav>
      </div>
    </div>
  </section>

  <!-- Los seis servicios, uno por sección, con su ancla. -->
  <template v-for="(service, index) in services" :key="service.slug">
    <section
      :id="service.slug"
      class="scroll-mt-(--space-3xl) border-t border-hair py-(--section-gap-l)"
    >
      <div class="container">
        <div class="grid gap-(--gap-columns) lg:grid-cols-12 lg:items-start">
          <div class="lg:col-span-5">
            <div class="flex items-start gap-(--space-md)">
              <component
                :is="icon(service.icon)"
                class="text-dim mt-2 size-6 shrink-0"
                aria-hidden="true"
              />
              <h2 class="text-head">{{ service.title }}</h2>
            </div>

            <a
              :href="whatsappLink(`Hola, quiero cotizar el servicio de ${service.title}.`)"
              target="_blank"
              rel="noopener noreferrer"
              class="btn mt-(--space-xl) whitespace-nowrap"
            >
              <MessageCircle class="size-4 shrink-0" aria-hidden="true" />
              Cotizar este servicio
            </a>
          </div>

          <!-- Uno: las dos listas apiladas, como el registro del proceso. -->
          <template v-if="index % 2 === 0">
            <div class="lg:col-span-7">
              <p class="text-dim max-w-[52ch] leading-relaxed">
                {{ service.description }}
              </p>

              <div class="mt-(--space-2xl)">
                <h3 class="text-item text-fg">Qué incluye</h3>
                <ul class="mt-(--space-md)">
                  <li
                    v-for="item in service.includes"
                    :key="item"
                    class="border-hair text-dim flex gap-(--space-sm) border-t py-(--space-sm) text-sm leading-relaxed"
                  >
                    <Check class="mt-1 size-4 shrink-0" aria-hidden="true" />
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </div>

              <div class="mt-(--space-2xl)">
                <h3 class="text-item text-fg">Qué recibes</h3>
                <ul class="mt-(--space-md)">
                  <li
                    v-for="item in service.deliverables"
                    :key="item"
                    class="border-hair text-dim flex gap-(--space-sm) border-t py-(--space-sm) text-sm leading-relaxed"
                  >
                    <Package class="mt-1 size-4 shrink-0" aria-hidden="true" />
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </template>

          <!-- Dos: la respuesta arriba y los dos bloques, uno al lado del otro. -->
          <template v-else>
            <div class="lg:col-span-7">
              <p class="lead max-w-[54ch]">{{ service.description }}</p>
            </div>

            <div
              class="mt-(--section-gap-s) grid gap-(--gap-columns) sm:grid-cols-2 lg:col-span-12"
            >
              <div class="panel p-(--space-lg)">
                <h3 class="text-item text-fg">Qué incluye</h3>
                <ul class="mt-(--space-md)">
                  <li
                    v-for="item in service.includes"
                    :key="item"
                    class="border-hair text-dim flex gap-(--space-sm) border-t py-(--space-md) text-sm leading-relaxed"
                  >
                    <Check class="mt-1 size-4 shrink-0" aria-hidden="true" />
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </div>

              <div class="panel p-(--space-lg)">
                <h3 class="text-item text-fg">Qué recibes</h3>
                <ul class="mt-(--space-md)">
                  <li
                    v-for="item in service.deliverables"
                    :key="item"
                    class="border-hair text-dim flex gap-(--space-sm) border-t py-(--space-md) text-sm leading-relaxed"
                  >
                    <Package class="mt-1 size-4 shrink-0" aria-hidden="true" />
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </template>
        </div>
      </div>
    </section>
  </template>

  <!-- El cierre: precios y contacto, en un solo bloque. -->
  <section class="border-hair border-t">
    <FaqSection />
    <ContactSection />
  </section>
</template>

<script setup lang="ts">
import type { Component } from "vue";
import {
  Check,
  CodeXml,
  LayoutDashboard,
  LifeBuoy,
  MessageCircle,
  Package,
  Search,
  ShoppingCart,
  Workflow,
} from "@lucide/vue";
import { services } from "~/data/services";
import { whatsappLink } from "~/data/site";

const icons: Record<string, Component> = {
  code: CodeXml,
  cart: ShoppingCart,
  workflow: Workflow,
  dashboard: LayoutDashboard,
  support: LifeBuoy,
  search: Search,
};

const icon = (name: string) => icons[name] ?? CodeXml;

useSeo({
  title: "Servicios web y automatización | Barco Soluciones IT",
  description:
    "Desarrollo web a medida, tiendas online, automatización de procesos, dashboards, mantenimiento y SEO local para empresas en Caracas y toda Venezuela.",
  path: "/servicios",
});
</script>
