// Lista los bloques de primer nivel de la página tal como los cuenta el linter.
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
  await page.goto(url, { waitUntil: "networkidle2", timeout: 40000 });
  await new Promise((r) => setTimeout(r, 1500));

  const info = await page.evaluate(() => {
    const els = [
      ...document.querySelectorAll("section, main > div, footer"),
    ].filter((s) => s.getBoundingClientRect().height > 40);
    const kept = els.filter(
      (s) => !els.some((o) => o !== s && o.contains(s)),
    );
    return {
      total: els.length,
      kept: kept.map((s) => ({
        tag: s.tagName,
        head: (s.querySelector("h1,h2,h3")?.textContent || "").trim().slice(0, 44),
        h: Math.round(s.getBoundingClientRect().height),
      })),
    };
  });

  console.log(`\n=== ${url} ===`);
  console.log("bloques candidatos:", info.total, "| cuenta el linter:", info.kept.length);
  info.kept.forEach((k) => console.log("  ", k.tag, "|", k.h + "px |", k.head));

  await page.close();
}

await browser.close();
