// Pre-renders every page of the built site to static HTML (dist/<route>/index.html).
// Why: GitHub Pages has no SPA routing, so deep links like /about were served from
// 404.html with an HTTP 404 status, and link previews (LinkedIn, Messenger) only saw
// the generic tags. Pre-rendered pages return 200 and carry their own title,
// description, Open Graph tags and canonical URL. Also writes sitemap.xml.
import { createRequire } from "node:module";
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { base, serveDist } from "./serve-dist.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const siteUrl = (process.env.SITE_URL || "https://pressiann069-collab.github.io" + base).replace(
  /\/?$/,
  "/",
);
const template = readFileSync("dist/404.html", "utf8"); // untouched copy of index.html
const { origin, close } = await serveDist();
const browser = await chromium.launch();
const page = await browser.newPage();

const esc = (v) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const seen = new Set();
const queue = [base];
const routes = [];

while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  seen.add(path);
  await page.goto(origin + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(150);
  const data = await page.evaluate((b) => {
    const tags = {};
    for (const m of document.head.querySelectorAll("meta[name], meta[property]")) {
      const key = m.getAttribute("property") ? "property" : "name";
      tags[`${key}|${m.getAttribute(key)}`] = m.getAttribute("content") || "";
    }
    const links = [...document.querySelectorAll("a[href]")]
      .map((a) => new URL(a.getAttribute("href"), location.href))
      .filter((u) => u.origin === location.origin && u.pathname.startsWith(b))
      .filter((u) => !u.pathname.includes("/files/") && !/\.\w+$/.test(u.pathname))
      .map((u) => u.pathname.replace(/\/$/, "") || "/");
    return {
      title: document.title,
      tags,
      links,
      html: document.getElementById("root")?.innerHTML ?? "",
    };
  }, base);
  if (!data.html || data.html.includes(">404<")) continue; // not a real page
  for (const l of data.links) {
    const p = l === "/" || l + "/" === base ? base : l;
    if (!seen.has(p)) queue.push(p);
  }

  const rel = path.slice(base.length).replace(/\/$/, "");
  const url = siteUrl + (rel ? rel + "/" : "");
  const tags = { ...data.tags };
  const desc = tags["name|description"] || "";
  tags["property|og:url"] = url;
  tags["property|og:title"] ||= data.title;
  tags["property|og:description"] ||= desc;
  tags["name|twitter:title"] = tags["property|og:title"];
  tags["name|twitter:description"] = tags["property|og:description"];
  const head = [
    `<title>${esc(data.title)}</title>`,
    `<link rel="canonical" href="${url}" />`,
    ...Object.entries(tags).map(([k, v]) => {
      const [attr, name] = k.split("|");
      return `<meta ${attr}="${name}" content="${esc(v)}" />`;
    }),
  ].join("\n    ");

  const out = template
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<meta\s+(name|property)="[^"]*"\s+content="[^"]*"\s*\/?>\s*/g, "")
    .replace(/<meta\s+(name|property)="[^"]*"\s+content=\s*"[^"]*"\s*\/?>/g, "")
    .replace("</head>", `  ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${data.html}</div>`);
  const dir = join("dist", rel);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), out);
  routes.push(url);
  console.log(`prerendered ${path}`);
}

await browser.close();
close();

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
    .map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`)
    .join("\n")}\n</urlset>\n`,
);
appendFileSync("dist/robots.txt", `\nSitemap: ${siteUrl}sitemap.xml\n`);
console.log(`sitemap: ${routes.length} pages`);
