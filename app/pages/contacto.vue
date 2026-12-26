<template>
  <ContactSection
    :heading="1"
    title="Escríbenos. Te respondemos en 24 horas."
    lead="Cuéntanos qué necesitas y te mandamos un presupuesto con precios y plazos."
  />
  <WorkStrip />
  <NextSteps />
  <FaqSection />
</template>

<script setup lang="ts">
useSeo({
  title: "Contacto | Barco Soluciones IT",
  description:
    "Escríbenos a Barco Soluciones IT. WhatsApp, correo y formulario para cotizar tu proyecto de desarrollo web en Caracas. Respondemos en menos de 24 horas.",
  path: "/contacto",
});
</script>
