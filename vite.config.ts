import { readdirSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";

// BASE_PATH is set by the GitHub Pages workflow (e.g. "/my-repo/").
// For a "username.github.io" repo or a custom domain it is "/".
// Case-study PDFs found in public/files/case-studies/{en,bg}/ at build time.
const pdfsIn = (lang: string) =>
  readdirSync(`public/files/case-studies/${lang}`)
    .filter((f) => f.endsWith(".pdf"))
    .map((f) => f.slice(0, -4));

export default defineConfig({
  define: {
    __CASE_STUDY_PDFS__: JSON.stringify({ en: pdfsIn("en"), bg: pdfsIn("bg") }),
  },
  resolve: { tsconfigPaths: true },
  base: process.env["BASE_PATH"] || "/",
  // cv-print.html is the printable CV that scripts/build-cv.mjs turns into PDFs.
  build: { rollupOptions: { input: { main: "index.html", cv: "cv-print.html" } } },
  plugins: [tanstackRouter({ target: "react", autoCodeSplitting: true }), react(), tailwindcss()],
});
