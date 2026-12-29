/**
 * El CV se detecta solo: deja un PDF en `src/assets/cv/` y el botón pasa de
 * "Pedir mi CV" (abre un correo) a "Descargar CV". No hay que tocar código.
 */
const files = import.meta.glob<string>("../assets/cv/*.pdf", {
  eager: true,
  query: "?url",
  import: "default",
});

export const cvUrl: string | null = Object.values(files)[0] ?? null;
export const cvFileName = "Robert-Gonzalez-CV.pdf";
