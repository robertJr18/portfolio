import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  server: {
    host: "::",
    port: 8080,
  },
  // v2/ es una copia archivada: que Vite no la analice
  optimizeDeps: { entries: ["index.html"] },
  // portafolio/index.html solo cambia los metadatos: la vista previa al compartir es otra
  build: { rollupOptions: { input: ["index.html", "portafolio/index.html"] } },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
