<template>
  <section
    class="border-hair border-t"
    :class="heading === 1 ? 'pt-(--section-gap-s) pb-(--space-2xl)' : 'py-(--section-gap)'"
  >
    <div class="container">
      <!-- En su propia página, el bloque abre con el titular a todo el ancho:
           el formulario queda a la vista sin pelear con el texto. -->
      <div v-if="heading === 1" class="border-hair border-b pb-(--space-xl)">
        <h1>
          {{ title }}
        </h1>
        <p class="lead mt-(--space-lg)">
          {{ lead }}
        </p>
      </div>

      <div
        class="grid gap-(--gap-columns) lg:grid-cols-12"
        :class="heading === 1 ? 'mt-(--space-lg)' : ''"
      >
        <div class="lg:col-span-5">
          <template v-if="heading !== 1">
            <h2>
              {{ title }}
            </h2>
            <p class="lead mt-(--space-md)">
              {{ lead }}
            </p>
          </template>

          <dl
            class="grid gap-(--space-lg) sm:grid-cols-2"
            :class="heading === 1 ? '' : 'mt-(--space-xl)'"
          >
            <div>
              <dt class="label">WhatsApp</dt>
              <dd class="mt-1">
                <a
                  :href="whatsappLink('Hola, quiero cotizar un proyecto.')"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-fg hover:text-signal transition-colors"
                >
                  {{ site.phoneDisplay }}
                </a>
              </dd>
            </div>

            <div>
              <dt class="label">Correo</dt>
              <dd class="mt-1">
                <a
                  :href="`mailto:${site.email}`"
                  class="text-fg hover:text-signal transition-colors"
                >
                  {{ site.email }}
                </a>
              </dd>
            </div>

            <div>
              <dt class="label">Dónde</dt>
              <dd class="text-dim mt-1 text-sm">
                {{ site.location.city }}, Venezuela. Atención remota en todo el país.
              </dd>
            </div>

            <div>
              <dt class="label">Horario</dt>
              <dd class="text-dim mt-1 text-sm">{{ site.hours }}</dd>
            </div>
          </dl>

          <p class="label mt-(--space-lg)">Formas de pago</p>
          <div class="mt-3 flex flex-wrap gap-2">
            <span v-for="method in site.paymentMethods" :key="method" class="chip">
              {{ method }}
            </span>
          </div>
        </div>

        <div class="lg:col-span-7">
          <form class="space-y-(--space-lg)" novalidate @submit.prevent="submit">
            <div class="grid gap-(--space-lg) sm:grid-cols-2">
              <div>
                <label for="nombre" class="label mb-2 block">Nombre</label>
                <input
                  id="nombre"
                  v-model.trim="form.nombre"
                  name="nombre"
                  type="text"
                  autocomplete="name"
                  required
                  class="input"
                  placeholder="Cómo te llamas"
                />
              </div>

              <div>
                <label for="email" class="label mb-2 block">Correo</label>
                <input
                  id="email"
                  v-model.trim="form.email"
                  name="email"
                  type="email"
                  autocomplete="email"
                  required
                  class="input"
                  placeholder="tucorreo@empresa.com"
                />
              </div>

              <div>
                <label for="telefono" class="label mb-2 block">Teléfono o WhatsApp</label>
                <input
                  id="telefono"
                  v-model.trim="form.telefono"
                  name="telefono"
                  type="tel"
                  autocomplete="tel"
                  class="input"
                  placeholder="+58 424 000 0000"
                />
              </div>

              <div>
                <label for="servicio" class="label mb-2 block">Qué necesitas</label>
                <select id="servicio" v-model="form.servicio" name="servicio" class="input">
                  <option value="">Elige un servicio</option>
                  <option v-for="service in services" :key="service.slug" :value="service.title">
                    {{ service.title }}
                  </option>
                  <option value="Otro">Otro, todavía no lo sé</option>
                </select>
              </div>
            </div>

            <div>
              <label for="mensaje" class="label mb-2 block">Cuéntanos</label>
              <textarea
                id="mensaje"
                v-model.trim="form.mensaje"
                name="mensaje"
                rows="5"
                required
                class="input resize-y"
                placeholder="Qué vendes, qué quieres resolver y en qué plazo"
              />
            </div>

            <!-- Campo trampa: invisible para las personas, visible para los bots. -->
            <div class="hidden" aria-hidden="true">
              <label for="sitio-web">Sitio web</label>
              <input
                id="sitio-web"
                v-model="form.sitioWeb"
                name="sitio-web"
                type="text"
                tabindex="-1"
                autocomplete="off"
              />
            </div>

            <div v-if="turnstileSiteKey" ref="turnstileEl" class="min-h-[65px]" />

            <div
              class="flex flex-col gap-(--space-md) sm:flex-row sm:items-center sm:justify-between"
            >
              <button
                type="submit"
                class="btn btn--primary whitespace-nowrap"
                :disabled="state === 'sending'"
              >
                <LoaderCircle
                  v-if="state === 'sending'"
                  class="size-4 animate-spin motion-reduce:animate-none"
                  aria-hidden="true"
                />
                {{ submitLabel }}
              </button>

              <p class="text-dim text-xs">No compartimos tus datos.</p>
            </div>

            <p
              v-if="state === 'success'"
              role="status"
              class="border-hair bg-panel text-fg rounded-[10px] border px-(--space-md) py-(--space-sm) text-sm"
            >
              Recibimos tu solicitud. Te respondemos por correo o WhatsApp en menos de 24 horas
              hábiles.
            </p>

            <p
              v-if="state === 'error'"
              role="alert"
              class="border-hair bg-panel text-fg rounded-[10px] border px-(--space-md) py-(--space-sm) text-sm"
            >
              {{ errorMessage }}
              <a
                :href="whatsappLink('Hola, quiero cotizar un proyecto para mi empresa.')"
                target="_blank"
                rel="noopener noreferrer"
                class="text-signal underline underline-offset-4"
              >
                Escríbenos por WhatsApp
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { LoaderCircle } from "@lucide/vue";
import { services } from "~/data/services";
import { site, whatsappLink } from "~/data/site";

/**
 * El bloque de contacto sirve de cierre en varias páginas y de portada en
 * /contacto. Ahí el título es el h1 de la página y el bloque es el hero.
 */
const props = withDefaults(
  defineProps<{
    title?: string;
    lead?: string;
    heading?: 1 | 2;
  }>(),
  {
    title: "Hablemos",
    lead: "Respondemos en menos de 24 horas hábiles.",
    heading: 2,
  },
);

const title = computed(() => props.title);
const lead = computed(() => props.lead);
const heading = computed(() => props.heading);

const config = useRuntimeConfig();
const turnstileSiteKey = config.public.turnstileSiteKey as string;

const form = reactive({
  nombre: "",
  email: "",
  telefono: "",
  servicio: "",
  mensaje: "",
  sitioWeb: "",
});

const state = ref<"idle" | "sending" | "success" | "error">("idle");
const errorMessage = ref("");
const turnstileToken = ref("");

const submitLabel = computed(() =>
  state.value === "sending" ? "Enviando" : "Enviar la solicitud",
);

const turnstileEl = ref<HTMLElement | null>(null);
const { render, reset } = useTurnstile(turnstileSiteKey);

onMounted(async () => {
  if (!turnstileSiteKey || !turnstileEl.value) return;
  await render(turnstileEl.value, (token) => {
    turnstileToken.value = token;
  });
});

async function submit() {
  if (state.value === "sending") return;

  if (!form.nombre || !form.email || !form.mensaje) {
    state.value = "error";
    errorMessage.value = "Faltan el nombre, el correo o el mensaje.";
    return;
  }

  state.value = "sending";
  errorMessage.value = "";

  try {
    await $fetch("/api/contact", {
      method: "POST",
      body: {
        nombre: form.nombre,
        email: form.email,
        telefono: form.telefono,
        servicio: form.servicio,
        mensaje: form.mensaje,
        sitioWeb: form.sitioWeb,
        turnstileToken: turnstileToken.value,
      },
    });

    state.value = "success";
    form.nombre = "";
    form.email = "";
    form.telefono = "";
    form.servicio = "";
    form.mensaje = "";
    reset();
  } catch (error: unknown) {
    state.value = "error";
    const fetchError = error as { data?: { statusMessage?: string } };
    errorMessage.value =
      fetchError.data?.statusMessage ||
      "No pudimos enviar el mensaje. Intenta de nuevo o escríbenos por WhatsApp.";
    reset();
  }
}
</script>

<style scoped>
.input {
  width: 100%;
  min-height: 48px;
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius-pill);
  border: var(--rule-hair) solid var(--color-muted);
  background: var(--color-paper-3);
  color: var(--color-ink);
  font-size: var(--text-md);
  outline: none;
  transition:
    border-color var(--dur-short) var(--ease-out),
    background-color var(--dur-short) var(--ease-out);
}

.input::placeholder {
  color: var(--color-muted);
}

.input:hover {
  border-color: var(--color-muted);
}

.input:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

textarea.input {
  border-radius: var(--radius-card);
  line-height: 1.55;
}

select.input {
  appearance: none;
}
</style>
