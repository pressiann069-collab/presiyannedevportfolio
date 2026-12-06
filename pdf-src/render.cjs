// Renders pdf-src/<slug>.html -> public/files/case-studies/en/<slug>.pdf
const { chromium } = require("playwright");
const path = require("path");
(async () => {
  const slugs = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage();
  for (const s of slugs) {
    await p.goto("file://" + path.resolve(__dirname, s + ".html"));
    await p.waitForLoadState("networkidle");
    await p.evaluate(() => document.fonts.ready);
    const title = await p.title();
    process.env.DOC_TITLE = title.replace(/ — Presiyan Nedev$/, "");
    const out = path.resolve(__dirname, "../public/files/case-studies/en", s + ".pdf");
    await p.pdf({
      path: out,
      format: "A4",
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate:
        '<div style="font-size:7px;width:100%;padding:0 20mm;color:#8a8aa3;display:flex;justify-content:space-between;font-family:sans-serif"><span>Presiyan Nedev · ' +
        (process.env.DOC_TITLE || "Case Study") +
        '</span><span class="pageNumber"></span></div>',
    });

    console.log("wrote", out);
  }
  await b.close();
})();
