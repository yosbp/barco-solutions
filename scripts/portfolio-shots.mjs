// Genera las capturas del portafolio a partir de las imágenes del sitio.
// Uso: node scripts/portfolio-shots.mjs <caracascity-home> <senales> [dashboard] [instagram]
//
// Las capturas se toman con Chrome (ver README) y se convierten a WebP
// con un recorte 4:3, que es la proporción de las tarjetas.

import sharp from "sharp";

const [home, senales, dashboard, instagram] = process.argv.slice(2);

if (!home || !senales) {
  console.error(
    "Uso: node scripts/portfolio-shots.mjs <home> <senales> [dashboard] [instagram]",
  );
  process.exit(1);
}

const OUT = new URL("../public/img/portfolio/", import.meta.url).pathname.replace(
  /^\/([A-Za-z]:)/,
  "$1",
);

/** Recorta a 4:3 desde arriba y deja el WebP listo para el sitio. */
async function toCard(source, output, width = 1200) {
  const image = sharp(source);
  const { width: w, height: h } = await image.metadata();

  const targetWidth = Math.min(w, Math.round(h * (4 / 3)));
  const targetHeight = Math.round(targetWidth * (3 / 4));

  await image
    .extract({
      left: 0,
      top: 0,
      width: targetWidth,
      height: Math.min(targetHeight, h),
    })
    .resize({ width })
    .webp({ quality: 86 })
    .toFile(output);

  console.log(`${output} (${targetWidth}x${targetHeight} -> ${width}px)`);
}

await toCard(home, `${OUT}caracascity.webp`);
await toCard(senales, `${OUT}senales.webp`);

if (dashboard) await toCard(dashboard, `${OUT}dashboard.webp`);
if (instagram) await toCard(instagram, `${OUT}automatizacion-instagram.webp`);
