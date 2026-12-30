<template>
  <!-- Qué pasa después del mensaje: la duda que frena a quien escribe.
       Sin plazos inventados: solo lo que el sitio ya promete (respuesta en
       24 horas, llamada de 20 minutos, precio por escrito). -->
  <section class="border-hair border-t py-(--section-gap)">
    <div class="container">
      <div class="grid gap-(--gap-columns) lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2>Qué pasa después de que nos escribes</h2>
          <p class="lead mt-(--space-md)">
            Tres pasos y un precio por escrito, sin letra pequeña.
          </p>
        </div>

        <div class="lg:col-span-7">
          <ol>
            <li v-for="step in steps" :key="step.number" class="row items-start">
              <div class="flex flex-col gap-2">
                <span class="measured">{{ step.number }}</span>
              </div>

              <div>
                <h3 class="text-fg">{{ step.title }}</h3>
                <p class="text-dim mt-2 text-sm leading-relaxed">
                  {{ step.description }}
                </p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const steps = [
  {
    number: "01",
    title: "Te respondemos",
    description: "En menos de 24 horas hábiles, por correo o por WhatsApp.",
  },
  {
    number: "02",
    title: "Vemos tu caso",
    description:
      "Una llamada de 20 minutos o unos mensajes: qué vendes y qué quieres resolver.",
  },
  {
    number: "03",
    title: "Te mandamos precio y plazo",
    description: "Por escrito, con lo que incluye y lo que no.",
  },
];
</script>
