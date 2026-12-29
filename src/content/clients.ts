/** Los logos se detectan solos: deja los archivos en `src/assets/clients/`. */
const files = import.meta.glob<string>("../assets/clients/*.{svg,png,webp,jpg,jpeg}", {
  eager: true,
  query: "?url",
  import: "default",
});

export const clients = Object.entries(files).map(([path, logo]) => ({
  logo,
  name: path.split("/").pop()!.replace(/\.\w+$/, "").replace(/[-_]+/g, " "),
}));
