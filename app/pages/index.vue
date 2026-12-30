<template>
  <HeroSection />
  <FiguresBand />
  <WorkGrid />
  <AudienceSection />
  <ServicesTable />
  <IncludedSection />
  <FaqSection />
  <ContactSection />
</template>

<script setup lang="ts">
useSeo({
  title: "Desarrollo web en Caracas | Barco Soluciones IT",
  description:
    "Agencia de desarrollo web y automatización en Caracas. Sitios web, tiendas online, bots de WhatsApp y sistemas a medida para empresas en Venezuela.",
});

useJsonLd({
  "@type": "WebSite",
  name: "Barco Soluciones IT",
  url: "https://barcosolucionesit.com",
  inLanguage: "es-VE",
});
</script>
