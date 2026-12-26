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

// The AI agents page handles visitors' API keys, so the built page may only talk to Anthropic.
const agentsCsp = {
  name: "ai-agents-csp",
  apply: "build" as const,
  transformIndexHtml(html: string, ctx: { path: string }) {
    if (!ctx.path.includes("ai-agents/tools")) return html;
    const csp =
      "default-src 'none'; script-src 'self'; worker-src 'self' blob:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com data:; img-src 'self' data: blob:; connect-src 'self' data: blob: https://api.anthropic.com; base-uri 'none'; form-action 'none'";
    return html.replace(
      "<head>",
      `<head>\n<meta http-equiv="Content-Security-Policy" content="${csp}">`,
    );
  },
};

export default defineConfig({
  define: {
    __CASE_STUDY_PDFS__: JSON.stringify({ en: pdfsIn("en"), bg: pdfsIn("bg") }),
  },
  resolve: { tsconfigPaths: true },
  base: process.env["BASE_PATH"] || "/",
  // cv-print.html is the printable CV that scripts/build-cv.mjs turns into PDFs.
  // ai-agents/ holds the AI agents: a start page and the tools, separate from the React site.
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        cv: "cv-print.html",
        agents: "ai-agents/index.html",
        agentTools: "ai-agents/tools/index.html",
      },
    },
  },
  plugins: [
    tanstackRouter({ target: "react", autoCodeSplitting: true }),
    react(),
    tailwindcss(),
    agentsCsp,
  ],
});
