interface ContactBody {
  nombre?: string;
  email?: string;
  telefono?: string;
  servicio?: string;
  mensaje?: string;
  sitioWeb?: string;
  turnstileToken?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

/** Registro simple de envíos por IP (la instancia es efímera, suficiente para frenar bots). */
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

async function verifyTurnstile(token: string, ip: string, secret: string) {
  if (!token) return false;

  const result = await $fetch<{ success: boolean }>(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      body: new URLSearchParams({
        secret,
        response: token,
        remoteip: ip,
      }).toString(),
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    },
  );

  return Boolean(result?.success);
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event);
  const body = await readBody<ContactBody>(event);
  const ip = getRequestIP(event, { xForwardedFor: true }) ?? "desconocida";

  // Campo trampa: los bots rellenan todo, las personas no.
  if (body.sitioWeb) {
    return { ok: true };
  }

  if (rateLimited(ip)) {
    throw createError({
      statusCode: 429,
      statusMessage: "Demasiados envíos seguidos. Espera unos minutos e inténtalo de nuevo.",
    });
  }

  const nombre = String(body.nombre ?? "").trim();
  const email = String(body.email ?? "").trim();
  const telefono = String(body.telefono ?? "").trim();
  const servicio = String(body.servicio ?? "").trim();
  const mensaje = String(body.mensaje ?? "").trim();

  if (!nombre || !email || !mensaje) {
    throw createError({
      statusCode: 400,
      statusMessage: "Faltan el nombre, el correo o el mensaje.",
    });
  }

  if (!EMAIL_PATTERN.test(email)) {
    throw createError({
      statusCode: 400,
      statusMessage: "El correo no parece válido.",
    });
  }

  if (nombre.length > 120 || email.length > 160 || mensaje.length > 4000) {
    throw createError({
      statusCode: 400,
      statusMessage: "Algún campo es demasiado largo.",
    });
  }

  if (config.turnstileSecretKey) {
    const verified = await verifyTurnstile(
      String(body.turnstileToken ?? ""),
      ip,
      config.turnstileSecretKey,
    );

    if (!verified) {
      throw createError({
        statusCode: 400,
        statusMessage: "No pudimos verificar que eres una persona. Recarga la página e inténtalo otra vez.",
      });
    }
  }

  const recipient = config.contactEmail || "info@barcosolucionesit.com";

  if (!config.resendApiKey) {
    // Sin clave configurada: el mensaje se registra en los logs del Worker.
    console.warn("[contacto] RESEND_API_KEY no configurado", {
      nombre,
      email,
      telefono,
      servicio,
      mensaje,
    });

    return { ok: true, delivered: false };
  }

  await $fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.resendApiKey}`,
      "Content-Type": "application/json",
    },
    body: {
      from: "Barco Soluciones IT <web@barcosolucionesit.com>",
      to: [recipient],
      reply_to: email,
      subject: `Nuevo proyecto de ${nombre}${servicio ? ` — ${servicio}` : ""}`,
      text: [
        `Nombre: ${nombre}`,
        `Correo: ${email}`,
        `Teléfono: ${telefono || "—"}`,
        `Servicio de interés: ${servicio || "—"}`,
        "",
        mensaje,
      ].join("\n"),
    },
  });

  return { ok: true, delivered: true };
});
