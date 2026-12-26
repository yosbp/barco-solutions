export type ConsentState = "pending" | "granted" | "denied";

const STORAGE_KEY = "bsi-consent";

/** El estado por defecto: nada se guarda hasta que la persona decide. */
const DENIED = {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  analytics_storage: "denied",
  functionality_storage: "denied",
  personalization_storage: "denied",
  security_storage: "granted",
} as const;

/**
 * El consentimiento de la analítica.
 *
 * El estado vive en localStorage y se le pasa a Google con un `consent
 * update`. El valor por defecto (denegar) lo pone el script que va en el
 * `<head>`, antes de que se cargue el de Google: así no se escribe ninguna
 * cookie de medición antes de que la persona conteste.
 */
export function useConsent() {
  const state = useState<ConsentState>("bsi-consent", () => "pending");
  const ready = useState<boolean>("bsi-consent-ready", () => false);
  const { gtag } = useGtag();

  const granted = computed(() => state.value === "granted");

  function read() {
    if (!import.meta.client) return;
    const stored = localStorage.getItem(STORAGE_KEY);
    state.value = stored === "granted" || stored === "denied" ? stored : "pending";
    ready.value = true;
  }

  function decide(next: Exclude<ConsentState, "pending">) {
    state.value = next;
    if (!import.meta.client) return;
    localStorage.setItem(STORAGE_KEY, next);
    gtag("consent", "update", {
      ...DENIED,
      analytics_storage: next === "granted" ? "granted" : "denied",
    });
  }

  /** Vuelve a preguntar, desde el pie de página. */
  function reopen() {
    state.value = "pending";
    if (!import.meta.client) return;
    gtag("consent", "default", { ...DENIED });
  }

  onMounted(read);

  return { state, ready, granted, decide, reopen };
}
