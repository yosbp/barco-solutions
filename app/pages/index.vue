<template>
  <HeroSection />
  <FiguresBand />
  <WorkGrid />
  <ServicesTable />
  <ProcessIndex />
  <WhySection />
  <FaqSection />
  <ContactSection />
</template>

<script setup lang="ts">
useSeo({
  title: "Desarrollo web en Caracas | Barco Soluciones IT",
  description:
    "Agencia de desarrollo web en Caracas. Sitios web, tiendas online y automatizaciones a medida para empresas en Venezuela. Código propio y soporte en español.",
});

useJsonLd({
  "@type": "WebSite",
  name: "Barco Soluciones IT",
  url: "https://barcosolucionesit.com",
  inLanguage: "es-VE",
});
</script>
