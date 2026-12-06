import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";

// BASE_PATH is set by the GitHub Pages workflow (e.g. "/my-repo/").
// For a "username.github.io" repo or a custom domain it is "/".
export default defineConfig({
  resolve: { tsconfigPaths: true },
  base: process.env["BASE_PATH"] || "/",
  plugins: [tanstackRouter({ target: "react", autoCodeSplitting: true }), react(), tailwindcss()],
});
