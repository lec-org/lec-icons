import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  base: process.env.DOCS_BASE_PATH || "/",
  plugins: [react()],
  server: { fs: { allow: [fileURLToPath(new URL("..", import.meta.url))] } },
  css: { modules: { generateScopedName: "lic-[local]-[hash:base64:5]" } },
  build: { outDir: "dist", target: "es2022", assetsInlineLimit: 0 },
});
