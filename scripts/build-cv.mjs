// Generates the CV PDFs (EN + BG) from the built site, so the CV always matches the
// website content. Run after `npm run build`: it serves dist/, opens cv-print.html
// in Chromium and saves dist/files/Presiyan-Nedev-CV.pdf and Presiyan-Nedev-CV-BG.pdf.
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const base = process.env.BASE_PATH || "/";
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
};

const server = createServer((req, res) => {
  let path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (!path.startsWith(base)) return res.writeHead(404).end();
  path = normalize(join("dist", path.slice(base.length)));
  if (!path.startsWith("dist")) return res.writeHead(403).end();
  try {
    if (statSync(path).isDirectory()) path = join(path, "index.html");
    res.writeHead(200, { "content-type": types[extname(path)] || "application/octet-stream" });
    res.end(readFileSync(path));
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const origin = `http://127.0.0.1:${server.address().port}`;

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
server.close();
