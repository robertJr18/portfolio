/** El personaje animado se detecta solo: deja el archivo en `src/assets/avatar/`. */
const files = import.meta.glob<string>("../assets/avatar/*.{webp,png,gif,svg,webm}", {
  eager: true,
  query: "?url",
  import: "default",
});

const [path, url] = Object.entries(files)[0] ?? [];
export const customAvatar = url ? { url, isVideo: path!.endsWith(".webm") } : null;

/** Ropa de temporada: se quita sola el 7 de enero de 2027. Para quitarla antes, pon `false`. */
const holidays = new Date() < new Date(2027, 0, 7);
export const christmasSweater = holidays;
export const partyHat = holidays;
