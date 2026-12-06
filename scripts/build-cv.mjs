// Generates the CV PDFs (EN + BG) from the built site, so the CV always matches the
// website content. Run after `npm run build`: it serves dist/, opens cv-print.html
// in Chromium and saves dist/files/Presiyan-Nedev-CV.pdf and Presiyan-Nedev-CV-BG.pdf.
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { base, serveDist } from "./serve-dist.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const { origin, close } = await serveDist();

const browser = await chromium.launch();
mkdirSync("dist/files", { recursive: true });
for (const [lang, file] of [
  ["en", "Presiyan-Nedev-CV.pdf"],
  ["bg", "Presiyan-Nedev-CV-BG.pdf"],
]) {
  const page = await browser.newPage();
  await page.goto(`${origin}${base}cv-print.html?lang=${lang}`, { waitUntil: "networkidle" });
  await page.waitForSelector("body[data-ready]", { timeout: 30000 });
  await page.emulateMedia({ media: "print" });
  await page.pdf({
    path: `dist/files/${file}`,
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
  });
  console.log(`CV: dist/files/${file}`);
  await page.close();
}
await browser.close();
close();
