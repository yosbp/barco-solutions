interface TurnstileOptions {
  sitekey: string;
  callback: (token: string) => void;
  "expired-callback"?: () => void;
  "error-callback"?: () => void;
  theme?: "light" | "dark" | "auto";
}

declare global {
  interface Window {
    turnstile?: {
      render: (element: HTMLElement, options: TurnstileOptions) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId?: string) => void;
    };
  }
}

const SCRIPT_ID = "cf-turnstile-script";
const SCRIPT_SRC =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

export function useTurnstile(siteKey: string) {
  const widgetId = ref<string | null>(null);

  async function loadScript() {
    if (!import.meta.client) return;
    if (document.getElementById(SCRIPT_ID)) {
      await waitForScript();
      return;
    }

    await new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.src = SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error("No se pudo cargar Turnstile"));
      document.head.appendChild(script);
    });
  }

  function waitForScript() {
    return new Promise<void>((resolve) => {
      const check = () => {
        if (window.turnstile) resolve();
        else setTimeout(check, 50);
      };
      check();
    });
  }

  async function render(element: HTMLElement, onToken: (token: string) => void) {
    if (!siteKey) return;
    await loadScript();
    if (!window.turnstile) return;

    widgetId.value = window.turnstile.render(element, {
      sitekey: siteKey,
      callback: onToken,
      "expired-callback": () => onToken(""),
      "error-callback": () => onToken(""),
      theme: "auto",
    });
  }

  function reset() {
    if (widgetId.value && window.turnstile) {
      window.turnstile.reset(widgetId.value);
    }
  }

  return { render, reset };
}
