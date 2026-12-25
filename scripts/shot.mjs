// Captura una página (o la zona que le pidas) para revisarla a ojo.
// Uso: node scripts/shot.mjs <url> <salida.png> [ancho] [alto] [scrollY]

import { execSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const globalRoot = execSync("npm root -g", { encoding: "utf-8" }).trim();
const { default: puppeteer } = await import(
  pathToFileURL(`${globalRoot}/puppeteer-core/lib/puppeteer/puppeteer-core.js`).href
);

const CHROME =
  process.env.CHROME_PATH ??
  "C:/Users/Yosmar/AppData/Local/Google/Chrome/Application/chrome.exe";

const [url, out, w = "1440", h = "900", y = "0"] = process.argv.slice(2);

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

const page = await browser.newPage();
await page.setViewport({ width: Number(w), height: Number(h) });
await page.goto(url, { waitUntil: "networkidle2", timeout: 45000 });
await new Promise((r) => setTimeout(r, 1200));

if (Number(y) > 0) {
  await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), Number(y));
  await new Promise((r) => setTimeout(r, 600));
}

await page.screenshot({ path: out });
console.log(`Captura: ${out}`);

await browser.close();
