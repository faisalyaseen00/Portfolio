// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Served by GitHub Pages as a project site: https://faisalyaseen00.github.io/Portfolio/
export default defineConfig({
  site: "https://faisalyaseen00.github.io",
  base: "/Portfolio",
  trailingSlash: "ignore",
  build: { format: "directory" },
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
