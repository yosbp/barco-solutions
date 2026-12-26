// Mide el hero a 1280x800: dónde cae el titular y el primer enlace.
// Uso: node scripts/fold-check.mjs <url>

import { execSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const globalRoot = execSync("npm root -g", { encoding: "utf-8" }).trim();
const { default: puppeteer } = await import(
  pathToFileURL(`${globalRoot}/puppeteer-core/lib/puppeteer/puppeteer-core.js`).href
);

const CHROME =
  process.env.CHROME_PATH ??
  "C:/Users/Yosmar/AppData/Local/Google/Chrome/Application/chrome.exe";

const url = process.argv[2] ?? "http://127.0.0.1:8788/";

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 800 });

const measure = async (label) => {
  const r = await page.evaluate(() => {
    const h1 = document.querySelector("h1");
    if (!h1) return null;
    const hr = h1.getBoundingClientRect();
    const scope = h1.closest("section, header, main, div") || document.body;
    let cta = null;
    for (const c of scope.querySelectorAll("a, button")) {
      const cs = getComputedStyle(c);
      const b = c.getBoundingClientRect();
      if (cs.display !== "none" && cs.visibility !== "hidden" && b.width > 1 && (c.textContent || "").trim()) {
        cta = c;
        break;
      }
    }
    const cr = cta ? cta.getBoundingClientRect() : null;
    return {
      h1Top: Math.round(hr.top),
      h1Bottom: Math.round(hr.bottom),
      cta: cta ? (cta.textContent || "").trim().slice(0, 34) : null,
      ctaBottom: cr ? Math.round(cr.bottom) : null,
      banner: Boolean(document.querySelector(".consent-banner")),
    };
  });
  console.log(`--- ${label} ---`, JSON.stringify(r));
};

await page.goto(url, { waitUntil: "networkidle2", timeout: 45000 });
await new Promise((r) => setTimeout(r, 1200));
await measure("recién llegado (banner)");

await page.evaluate(() => localStorage.setItem("bsi-consent", "granted"));
await page.reload({ waitUntil: "networkidle2" });
await new Promise((r) => setTimeout(r, 1200));
await measure("con la decisión guardada (sin banner)");

await browser.close();
