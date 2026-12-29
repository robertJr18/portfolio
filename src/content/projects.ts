import cits from "@/assets/images/cits.webp";
import logistics from "@/assets/images/logistics-routes.webp";
import samarian from "@/assets/images/samarian-tour.webp";
import serbousek from "@/assets/images/serbousek-claims.webp";
import blurAttendance from "@/assets/showcase/asistencia.webp";
import blurCits from "@/assets/showcase/cits.webp";
import blurRegistry from "@/assets/showcase/registro.webp";
import blurSerbousek from "@/assets/showcase/serbousek.webp";
import { profile } from "./profile";

/** Sitios publicados, en grande. */
export const liveSites = [
  { id: "cits", image: cits, url: profile.citsUrl, stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Python"] },
  { id: "serbousek", image: serbousek, url: "https://www.serbousekclaims.com", stack: ["Next.js"] },
] as const;

/** Proyectos en equipo, con código a la vista. */
export const teamProjects = [
  {
    id: "samarian",
    name: "Samarian Tour",
    image: samarian,
    stack: ["Spring Boot", "PostgreSQL", "MongoDB", "Angular", "Docker"],
    code: "https://github.com/SamarianTour/samarianTour-platform",
  },
  {
    id: "logistics",
    name: "LogisticsRoutes",
    image: logistics,
    stack: ["Spring Boot", "PostgreSQL", "Redis", "React", "PWA"],
    code: "https://github.com/robertJr18/logistics-routes-backend",
  },
] as const;

/**
 * Capturas borrosas de la sección de experiencia. El desenfoque está en el propio archivo:
 * así los paneles internos no se pueden leer ni descargando la imagen.
 */
export const showcase = [
  { id: "lawyer", image: blurSerbousek, need: "web" },
  { id: "registry", image: blurRegistry, need: "system" },
  { id: "attendance", image: blurAttendance, need: "system" },
  { id: "institution", image: blurCits, need: "web" },
] as const;
