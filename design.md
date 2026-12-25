# Design: Barco Soluciones IT

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System

- Genre: modern-minimal
- Shape of the first page: Portfolio Grid (18) · hero Stage · nav slab · footer colophon
- Theme: Console (deal 3/3, seed agencia-desarrollo-web-caracas-8250)
- Axes: dark/grotesk-sans/chromatic-amber · posture: restrained
- Marca: el logotipo monocromo de Barco Soluciones IT manda. El ámbar es una persona (nosotros, el contacto); el azul frío es un instrumento (una lectura, una medida). Nunca se invierte ese reparto.

## Tokens

`app/assets/css/tokens.css` es la fuente de verdad. Los roles:

```css
:root {
  --color-paper: oklch(17% 0.008 250);   --color-paper-2: oklch(21% 0.009 250);   --color-paper-3: oklch(13.5% 0.007 250);
  --color-ink: oklch(95% 0.005 250);     --color-ink-2: oklch(83% 0.008 250);      --color-muted: oklch(71% 0.01 250);
  --color-rule: oklch(31% 0.01 250);     --color-rule-2: oklch(42% 0.012 250);
  --color-accent: oklch(82% 0.15 80);    --color-accent-ink: oklch(18% 0.04 75);   --color-accent-soft: oklch(29% 0.05 80);
  --color-focus: oklch(82% 0.15 80);     --color-cool: oklch(77% 0.12 245);        --color-cool-soft: oklch(29% 0.05 245);
  --font-display: "Host Grotesk", ui-sans-serif, system-ui, sans-serif;  --font-body: var(--font-display);
  --font-outlier: "Atkinson Hyperlegible Mono", ui-monospace, monospace;
  --radius-card: 10px;  --radius-pill: 6px;  --rule-hair: 1px;  --shadow-card: none;
}
```

La escala de espacio, la escala tipográfica, las curvas y las duraciones son las del scaffold y viven en `tokens.css`.

## Controles

- Primario: relleno `--color-accent` con tinta `--color-accent-ink` · radio 6px · 48px de alto
- Secundario: contorno de 1px `--color-rule-2` sobre `--color-paper-2` · mismo radio y alto
- Los chips llevan estado, no adorno: `--color-accent-soft` (una persona) o `--color-cool-soft` (un instrumento)

## Superficies

- Pelo fino: un panel es un borde de 1px `--color-rule` con `--color-paper-2` dentro, radio 10px
- Tres pasos, sin lámpara: el suelo (`--color-paper`), un panel un paso arriba (`--color-paper-2`) y el más profundo (`--color-paper-3`) para código, registros y fotografías
- Sin sombra, sin resplandor, sin degradado sobre una superficie
- Sin blur, sin orbes, sin retícula de fondo

## Movimiento

- Carácter: quieto. Un valor cambia cuando su origen cambia, en `--dur-short` con `--ease-out`
- Sin reveals, sin parallax, sin elevación al pasar el cursor
- Todo se ve sin JavaScript y con `prefers-reduced-motion` las transiciones terminan de golpe

## Páginas

- El trabajo es la propuesta: las capturas reales del producto mandan, con una línea de hecho al pie
- Cada sección tiene su propia forma: la rejilla, la tabla, los pasos, las filas, los desplegables, el formulario
- La acción del sitio es un contacto (WhatsApp) en la barra y otra vez al cierre
- Las capturas son imágenes del producto: no cuentan como fotografía de galería

## Exports

`app/assets/css/tokens.css` en este proyecto. Los bloques de Tailwind están en `app/assets/css/main.css`.
