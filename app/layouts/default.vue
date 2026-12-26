<template>
  <div class="consent-shell flex min-h-screen flex-col">
    <a
      href="#contenido"
      class="bg-signal focus:ring-instrument sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-100 focus:rounded-lg focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-signal-ink"
    >
      Saltar al contenido
    </a>

    <AppHeader />

    <main id="contenido" class="flex-1">
      <slot />
    </main>

    <AppFooter />

    <ConsentBanner />
  </div>
</template>
