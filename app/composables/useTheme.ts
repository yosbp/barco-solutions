export type Theme = "dark" | "light";

export function useTheme() {
  const theme = useState<Theme>("bsi-theme", () => "dark");

  function apply(next: Theme) {
    theme.value = next;
    if (import.meta.client) {
      // El atributo, no una clase: el tema delega en el atributo para no
      // tener que reescribir los tokens dos veces.
      document.documentElement.dataset.theme = next;
      document.documentElement.style.colorScheme = next;
      localStorage.setItem("bsi-theme", next);
    }
  }

  function toggle() {
    apply(theme.value === "dark" ? "light" : "dark");
  }

  onMounted(() => {
    const stored = localStorage.getItem("bsi-theme") as Theme | null;
    apply(stored === "light" ? "light" : "dark");
  });

  return { theme, toggle, apply };
}
