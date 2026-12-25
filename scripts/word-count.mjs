// Cuenta las palabras de los textos largos del portafolio.
// Uso: node scripts/word-count.mjs
//
// El presupuesto del gate 58 es de unas 95 palabras por pantalla de 900px, y
// en la ficha de caso el reto y la solución van en paneles contiguos: suman.

import { readFile } from "node:fs/promises";

const path = new URL("../app/data/projects.ts", import.meta.url).pathname.replace(
  /^\/([A-Za-z]:)/,
  "$1",
);

const source = await readFile(path, "utf-8");

const words = (text) =>
  text.split(/\s+/).filter((word) => /[A-Za-z]{2,}/.test(word)).length;

const blocks = source.split(/slug: "/).slice(1);

for (const block of blocks) {
  const title = (block.match(/title: "([^"]*)"/) || [])[1] || "?";
  const challenge = (block.match(/challenge:\s*"([^"]*)"/) || [])[1] || "";
  const solution = (block.match(/solution:\s*"([^"]*)"/) || [])[1] || "";
  const total = words(challenge) + words(solution);

  console.log(
    `${title.padEnd(24)} reto ${String(words(challenge)).padStart(3)}` +
      ` + solución ${String(words(solution)).padStart(3)}` +
      ` = ${String(total).padStart(3)}${total > 95 ? "  <-- pasa de 95" : ""}`,
  );
}
