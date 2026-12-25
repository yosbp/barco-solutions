// Mide el presupuesto de palabras por pantalla (gate 58 de Hallmark).
// Uso: node scripts/measure-screen.mjs <url> [y] [alto]
//
// Reproduce el cálculo del linter: suma las palabras de los nodos de texto
// visibles cuya caja se solapa con la ventana de 900px, y dice de dónde
// vienen.

import { execSync } from "node:child_process";
import { pathToFileURL } from "node:url";

// puppeteer-core vive en la instalación global (la requiere Hallmark).
const globalRoot = execSync("npm root -g", { encoding: "utf-8" }).trim();
const { default: puppeteer } = await import(
  pathToFileURL(`${globalRoot}/puppeteer-core/lib/puppeteer/puppeteer-core.js`).href
);

const CHROME =
  process.env.CHROME_PATH ??
  "C:/Users/Yosmar/AppData/Local/Google/Chrome/Application/chrome.exe";

const [url, yArg, heightArg] = process.argv.slice(2);
const y = Number(yArg ?? 0);
const height = Number(heightArg ?? 900);

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--no-sandbox"],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto(url, { waitUntil: "networkidle2" });
await new Promise((resolve) => setTimeout(resolve, 600));

const result = await page.evaluate(
  (start, height) => {
    const nodes = [];
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;

    while ((node = walk.nextNode())) {
      const text = node.textContent.trim();
      if (!text) continue;
      const parent = node.parentElement;
      if (!parent) continue;

      const rect = parent.getBoundingClientRect();
      if (!rect.height) continue;

      const top = rect.top + window.scrollY;
      const bottom = top + rect.height;
      const overlap = Math.max(0, Math.min(bottom, start + height) - Math.max(top, start));
      if (overlap <= 0) continue;

      const words = text
        .split(/\s+/)
        .filter((word) => /[A-Za-z]{2,}/.test(word)).length;
      if (!words) continue;

      nodes.push({
        tag: parent.tagName,
        cls: String(parent.className || "").slice(0, 40),
        words,
        text: text.slice(0, 46),
      });
    }

    nodes.sort((a, b) => b.words - a.words);

    return {
      total: nodes.reduce((sum, item) => sum + item.words, 0),
      top: nodes.slice(0, 12),
    };
  },
  y,
  height,
);

console.log(`Ventana desde y=${y}, alto=${height} · ${result.total} palabras`);
for (const item of result.top) {
  console.log(`  ${String(item.words).padStart(3)}  ${item.tag.padEnd(7)} ${item.text}`);
}

await browser.close();
