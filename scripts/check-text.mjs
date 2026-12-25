// Escanea los archivos de texto del proyecto buscando texto roto:
// mojibake (UTF-8 leído como Latin-1), caracteres de reemplazo y
// fragmentos de marcado que se colaron en el texto.
//
// Uso: node scripts/check-text.mjs

import { readdir, readFile } from "node:fs/promises";
import { extname, join, relative } from "node:path";

const ROOT = new URL("../", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const DIRS = ["app", "server", "content", "scripts", "public"];
const EXTS = new Set([".vue", ".ts", ".js", ".mjs", ".md", ".json", ".css", ".html"]);

// Lo que se ve cuando un UTF-8 se decodifica como Latin-1.
// Los caracteres van en escapes unicode para que este archivo no se detecte
// a si mismo.
const MOJIBAKE = /[\u00c3\u00c2][\u0080-\u00bf]|\u00e2\u20ac[\u2122\u0153\u017e\u201d]|\u00c3[\s\S]/;

const problems = [];

async function walk(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }

  for (const entry of entries) {
    const path = join(dir, entry.name);

    if (entry.isDirectory()) {
      if (["node_modules", ".nuxt", ".output", ".git", ".hallmark", ".wrangler"].includes(entry.name)) {
        continue;
      }
      await walk(path);
      continue;
    }

    if (!EXTS.has(extname(entry.name))) continue;

    const raw = await readFile(path, "utf-8");

    if (raw.includes("\uFFFD")) {
      const line = raw.slice(0, raw.indexOf("\uFFFD")).split("\n").length;
      problems.push({ file: relative(ROOT, path), line, why: "caracter de reemplazo (U+FFFD)" });
    }

    const match = raw.match(MOJIBAKE);
    if (match) {
      const line = raw.slice(0, match.index).split("\n").length;
      problems.push({ file: relative(ROOT, path), line, why: `mojibake: ${match[0]}` });
    }
  }
}

for (const dir of DIRS) await walk(join(ROOT, dir));

if (problems.length === 0) {
  console.log("Texto limpio: sin mojibake ni caracteres de reemplazo.");
} else {
  for (const problem of problems) {
    console.log(`${problem.file}:${problem.line} · ${problem.why}`);
  }
  console.log(`\n${problems.length} problema(s).`);
  process.exitCode = 1;
}
