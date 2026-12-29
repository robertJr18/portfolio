import logistics from "@/assets/images/logistics-routes.webp";
import samarian from "@/assets/images/samarian-tour.webp";
import { profile } from "./profile";

/** Datos de /portafolio. Los textos están en src/i18n, con la misma clave. */
export const jobs = [
  { id: "registry", stack: ["Python", "Flask", "SQLite", "pytest"], url: "https://projcits.pythonanywhere.com" },
  { id: "attendance", stack: ["Python", "Flask", "SQLite"], url: null },
  { id: "site", stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"], url: profile.citsUrl },
] as const;

export const featured = [
  { id: "samarian", name: "Samarian Tour", image: samarian, stack: ["Java 21", "Spring Boot", "PostgreSQL", "MongoDB", "Angular", "Docker"], code: "https://github.com/SamarianTour/samarianTour-platform" },
  { id: "logistics", name: "LogisticsRoutes", image: logistics, stack: ["Java 21", "Spring Boot", "PostgreSQL", "Redis", "AWS", "React"], code: "https://github.com/robertJr18/logistics-routes-backend" },
] as const;

export const more = [
  { id: "serbousek", name: "Serbousek Claims", stack: ["Next.js"], url: "https://www.serbousekclaims.com", kind: "site" },
  { id: "bus", name: "BusTransportJR", stack: ["Java", "Spring Boot", "PostgreSQL", "JWT"], url: "https://github.com/robertJr18/busTransport_JR", kind: "code" },
  { id: "coffee", name: "Coffee leaf miner", stack: ["Python", "TensorFlow", "scikit-learn", "OpenCV"], url: "https://github.com/JoseRodriguez0001/clasificacion-imagenes", kind: "code" },
  { id: "parser", name: "Trigonometric Parser", stack: ["Java"], url: "https://github.com/robertJr18/trigonometric-expression-parser", kind: "code" },
  { id: "lexer", name: "Java Lexer for C", stack: ["Java"], url: "https://github.com/robertJr18/JavaLexerForC", kind: "code" },
] as const;
