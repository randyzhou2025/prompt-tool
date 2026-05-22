import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

function viteBase(): string {
  const raw = process.env.VITE_BASE_PATH ?? "/";
  if (raw === "/" || raw === "") return "/";
  const withSlash = raw.startsWith("/") ? raw : `/${raw}`;
  return withSlash.endsWith("/") ? withSlash : `${withSlash}/`;
}

export default defineConfig({
  base: viteBase(),
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "src") },
  },
  server: {
    port: 5174,
    host: true,
  },
});

