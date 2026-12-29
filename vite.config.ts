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
  // Los tres abren la misma app. portfolio/ cambia la vista previa al compartir, y 404.html es la
  // que entrega Vercel cuando la dirección no existe.
  build: { rollupOptions: { input: ["index.html", "portfolio/index.html", "404.html"] } },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
