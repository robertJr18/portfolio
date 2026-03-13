import { createContext, useContext, useState, ReactNode } from "react";

type Lang = "en" | "es";

const translations = {
  en: {
    // Navbar
    navProjects: "Projects",
    navStack: "Stack",
    navAbout: "About",
    navContact: "Contact",

    // Hero
    heroLocation: "Santa Marta, Colombia",
    heroTitle: "Systems Engineering Student · Backend Developer",
    heroBio: "I build web applications with a strong backend focus — REST APIs, authentication systems, and database design. I care about clean architecture, good documentation, and maintainable code. Currently studying Systems Engineering at Universidad del Magdalena, with a growing interest in data science and data engineering.",
    heroViewProjects: "View Projects",
    heroContact: "Contact",

    // Projects
    projectsTitle1: "Selected",
    projectsTitle2: "Work",
    proj1Desc: "Enterprise backend for intercity bus transport and parcel management. Features JWT authentication, role-based access control (PASSENGER, CLERK, DRIVER, DISPATCHER, ADMIN), layered architecture, and comprehensive test coverage (~499 tests, 85–90% coverage).",
    proj2Desc: "University tutoring platform with role-based management, session tracking, and metrics. Deployed with custom domain.",
    proj3Desc: "Lexical analyzer and recursive descent parser (LL(1)) with AST construction and visualization. Built with Java AWT for the GUI interface.",
    proj4Desc: "Full database design for NBA seasonal data — conceptual and logical ER modeling, normalization, stored procedures, indexes, triggers, and optimized queries.",
    code: "Code",
    live: "Live",

    // Tech Stack
    stackTitle1: "Tech",
    stackTitle2: "Stack",
    stackBackend: "Backend & Languages",
    stackDatabases: "Databases",
    stackTools: "Tools & Infrastructure",
    stackFrontend: "Frontend (project support)",

    // About
    aboutTitle1: "About",
    aboutTitle2: "Me",
    aboutText: "I'm Robert, a 20-year-old Systems Engineering student from Santa Marta, Colombia. I focus on backend development — building systems that are structured, documented, and built to last. I've worked on academic projects with real-world scope: enterprise backends with security layers, deployed web platforms, and compiler-theory tools. I learn fast, take ownership of my work, and care deeply about code quality and good practices.",

    // Contact
    contactTitle1: "Get in",
    contactTitle2: "Touch",
    contactText: "Feel free to reach out for collaborations, opportunities, or just to say hello :)",
    contactEmail: "Send me an email",

    // Footer
    footerText: "",

    // Command palette
    cmdPlaceholder: "Type a command...",
    cmdNavigate: "Navigate",
    cmdActions: "Actions",
    cmdToggleTheme: "Toggle theme",
    cmdToggleLang: "Switch language",
    cmdHint: "Press",
    cmdOr: "or",
  },
  es: {
    navProjects: "Proyectos",
    navStack: "Stack",
    navAbout: "Sobre mí",
    navContact: "Contacto",

    heroLocation: "Santa Marta, Colombia",
    heroTitle: "Estudiante de Ingeniería de Sistemas · Desarrollador Backend",
    heroBio: "Construyo aplicaciones web con un enfoque fuerte en backend — APIs REST, sistemas de autenticación y diseño de bases de datos. Me importa la arquitectura limpia, la buena documentación y el código mantenible. Actualmente estudio Ingeniería de Sistemas en la Universidad del Magdalena, con un creciente interés en ciencia de datos e ingeniería de datos.",
    heroViewProjects: "Ver Proyectos",
    heroContact: "Contacto",

    projectsTitle1: "Trabajo",
    projectsTitle2: "Seleccionado",
    proj1Desc: "Backend empresarial para transporte de buses interurbanos y gestión de encomiendas. Incluye autenticación JWT, control de acceso por roles (PASAJERO, TAQUILLERO, CONDUCTOR, DESPACHADOR, ADMIN), arquitectura por capas y cobertura de pruebas (~499 tests, 85–90%).",
    proj2Desc: "Plataforma universitaria de tutorías con gestión por roles, seguimiento de sesiones y métricas. Desplegada con dominio personalizado.",
    proj3Desc: "Analizador léxico y parser de descenso recursivo (LL(1)) con construcción y visualización de AST. Construido con Java AWT para la interfaz gráfica.",
    proj4Desc: "Diseño completo de base de datos para datos de temporadas NBA — modelado ER conceptual y lógico, normalización, procedimientos almacenados, índices, triggers y consultas optimizadas.",
    code: "Código",
    live: "Demo",

    stackTitle1: "Tech",
    stackTitle2: "Stack",
    stackBackend: "Backend y Lenguajes",
    stackDatabases: "Bases de Datos",
    stackTools: "Herramientas e Infraestructura",
    stackFrontend: "Frontend (soporte a proyectos)",

    aboutTitle1: "Sobre",
    aboutTitle2: "Mí",
    aboutText: "Soy Robert, estudiante de Ingeniería de Sistemas de 20 años en Santa Marta, Colombia. Me enfoco en desarrollo backend — construyendo sistemas estructurados, documentados y hechos para durar. He trabajado en proyectos académicos con alcance real: backends empresariales con capas de seguridad, plataformas web desplegadas y herramientas de teoría de compiladores. Aprendo rápido, me hago responsable de mi trabajo y me importa profundamente la calidad del código y las buenas prácticas.",

    contactTitle1: "Ponte en",
    contactTitle2: "Contacto",
    contactText: "No dudes en contactarme para colaboraciones, oportunidades o simplemente para saludar :)",
    contactEmail: "Envíame un email",

    footerText: "",

    cmdPlaceholder: "Escribe un comando...",
    cmdNavigate: "Navegar",
    cmdActions: "Acciones",
    cmdToggleTheme: "Cambiar tema",
    cmdToggleLang: "Cambiar idioma",
    cmdHint: "Presiona",
    cmdOr: "o",
  },
} as const;

type Translations = { [K in keyof typeof translations.en]: string };

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>("en");
  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};
