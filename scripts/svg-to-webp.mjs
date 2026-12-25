// Convierte los SVG del portafolio a WebP (sharp viene con @nuxt/image).
// Uso: node scripts/svg-to-webp.mjs

import { readdir, readFile } from "node:fs/promises";
import { basename, extname, join } from "node:path";
import sharp from "sharp";

const dir = new URL("../public/img/portfolio/", import.meta.url).pathname.replace(
  /^\/([A-Za-z]:)/,
  "$1",
);

const files = await readdir(dir);

// El diagrama de la señal se guarda con su propio nombre: la captura de la
// landing es la imagen principal del proyecto.
const names = {
  "senales.svg": "senales-calculo.webp",
};

for (const file of files) {
  if (extname(file) !== ".svg") continue;

  const input = join(dir, file);
  const output = join(dir, names[file] ?? `${basename(file, ".svg")}.webp`);

  await sharp(await readFile(input), { density: 144 })
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 86 })
    .toFile(output);

  console.log(`${file} -> ${basename(output)}`);
}
