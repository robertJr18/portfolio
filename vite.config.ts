import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  server: {
    host: "::",
    port: 8080,
  },
  // Solo la portada: sin esto Vite analiza cualquier HTML de la carpeta
  optimizeDeps: { entries: ["index.html"] },
  // portfolio/index.html solo cambia los metadatos: la vista previa al compartir es otra
  build: { rollupOptions: { input: ["index.html", "portfolio/index.html"] } },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
