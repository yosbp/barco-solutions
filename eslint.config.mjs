import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt({
  rules: {
    // Vue 3 permite varios elementos en la raíz de una plantilla (fragmentos).
    // La regla es de Vue 2 y marcaba como error las plantillas de varias
    // secciones, que es el patrón normal de una página larga.
    "vue/no-multiple-template-root": "off",
    "vue/multi-root-component": "off",
    "vue/require-default-prop": "off",
    "@typescript-eslint/no-explicit-any": "warn",
    "vue/attributes-order": "off",
  },
});
