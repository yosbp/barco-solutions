// Prueba el consentimiento de analítica: banner, dataLayer y memoria.
// Uso: node scripts/consent-check.mjs <url>

import { execSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const globalRoot = execSync("npm root -g", { encoding: "utf-8" }).trim();
const { default: puppeteer } = await import(
  pathToFileURL(`${globalRoot}/puppeteer-core/lib/puppeteer/puppeteer-core.js`).href
);

const CHROME =
  process.env.CHROME_PATH ??
  "C:/Users/Yosmar/AppData/Local/Google/Chrome/Application/chrome.exe";

const url = process.argv[2] ?? "http://localhost:3000/";

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });

const read = () =>
  page.evaluate(() => ({
    banner: Boolean(document.querySelector('[class*="z-(--z-toast)"]')),
    consent: (window.dataLayer || [])
      .map((c) => {
        const args = Array.from(c);
        if (args[0] !== "consent") return null;
        return `${args[1]} analytics=${args[2]?.analytics_storage} ads=${args[2]?.ad_storage}`;
      })
      .filter(Boolean),
    stored: localStorage.getItem("bsi-consent"),
    cookies: document.cookie
      .split(";")
      .map((c) => c.trim().split("=")[0])
      .filter(Boolean)
      .join(", "),
  }));

const click = async (label) => {
  const ok = await page.evaluate((text) => {
    const b = [...document.querySelectorAll("button")].find(
      (x) => x.textContent?.trim() === text,
    );
    if (!b) return false;
    b.click();
    return true;
  }, label);
  await new Promise((r) => setTimeout(r, 900));
  return ok;
};

const show = async (title) => {
  const r = await read();
  console.log(`\n--- ${title} ---`);
  console.log("banner:", r.banner, "| decision:", r.stored ?? "(sin decidir)");
  console.log("cookies:", r.cookies || "(ninguna)");
  console.log("consent:", r.consent.join("  ·  ") || "(nada)");
};

await page.goto(url, { waitUntil: "networkidle2", timeout: 45000 });
await new Promise((r) => setTimeout(r, 1500));
await show("recién llegado");

console.log("\nclic en 'Solo los necesarios':", await click("Solo los necesarios"));
await show("tras rechazar");

console.log("\nclic en 'Preferencias de cookies':", await click("Preferencias de cookies"));
await show("tras volver a preguntar");

console.log("\nclic en 'Aceptar':", await click("Aceptar"));
await show("tras aceptar");

await page.reload({ waitUntil: "networkidle2" });
await new Promise((r) => setTimeout(r, 1500));
await show("tras recargar");

await browser.close();
