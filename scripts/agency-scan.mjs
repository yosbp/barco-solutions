// Extrae la estructura de webs de agencia: navegación, titulares y llamadas
// a la acción. Sirve para comparar patrones, no para copiar.
//
// Uso: node scripts/agency-scan.mjs <url> [<url> ...]

import { execSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const globalRoot = execSync("npm root -g", { encoding: "utf-8" }).trim();
const { default: puppeteer } = await import(
  pathToFileURL(`${globalRoot}/puppeteer-core/lib/puppeteer/puppeteer-core.js`).href
);

const CHROME =
  process.env.CHROME_PATH ??
  "C:/Users/Yosmar/AppData/Local/Google/Chrome/Application/chrome.exe";

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

for (const url of process.argv.slice(2)) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  try {
    await page.goto(url, { waitUntil: "networkidle2", timeout: 35000 });
    await new Promise((resolve) => setTimeout(resolve, 2500));

    const data = await page.evaluate(() => {
      const text = (node) =>
        (node.innerText || node.textContent || "")
          .replace(/\s+/g, " ")
          .trim();

      const nav = [...document.querySelectorAll("header a, nav a")]
        .map(text)
        .filter((t) => t && t.length < 40)
        .slice(0, 18);

      const heads = [...document.querySelectorAll("h1, h2")]
        .map((node) => ({ tag: node.tagName, text: text(node).slice(0, 90) }))
        .filter((h) => h.text)
        .slice(0, 16);

      const actions = [
        ...document.querySelectorAll("a, button"),
      ]
        .map(text)
        .filter(
          (t) =>
            t &&
            t.length < 42 &&
            /^(book|get|contact|see|view|start|let|talk|hire|work|our|explore|discover|request|schedule|quote|learn|see pricing|see work|view work|get started|get a quote|book a call)/i.test(
              t,
            ),
        )
        .filter((t, i, a) => a.indexOf(t) === i)
        .slice(0, 16);

      const sections = [...document.querySelectorAll("section")]
        .map((node) => {
          const head = node.querySelector("h1, h2, h3");
          return head ? text(head).slice(0, 70) : null;
        })
        .filter(Boolean)
        .slice(0, 16);

      return { nav, heads, actions, sections };
    });

    console.log(`\n=== ${url} ===`);
    console.log("nav   :", data.nav.join(" | "));
    console.log("titulos:", data.heads.map((h) => `${h.tag}:${h.text}`).join(" | "));
    console.log("acciones:", data.actions.join(" | "));
    console.log("secciones:", data.sections.join(" | "));
  } catch (e) {
    console.log(`\n=== ${url} ===\nerror: ${String(e).slice(0, 120)}`);
  }

  await page.close();
}

await browser.close();
