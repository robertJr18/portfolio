import { createContext, useContext, useState, ReactNode } from "react";

type Lang = "en" | "es";

const translations = {
  en: {
    // Navbar
    navExperience: "Experience",
    navProjects: "Projects",
    navStack: "Stack",
    navAbout: "About",
    navContact: "Contact",

    // Hero
    heroLocation: "Santa Marta, Colombia",
    heroTitle: "Systems Engineering Student · Full Stack Developer",
    heroBio: "I build complete web applications with a strong backend foundation — REST APIs, authentication, roles, and database design — and polished, responsive interfaces. I care about clean architecture, good documentation, and maintainable code. Currently studying Systems Engineering at Universidad del Magdalena, with a growing interest in data science and data engineering.",

    // Experience
    expTitle1: "Work",
    expTitle2: "Experience",
    expRole: "Full Stack Developer",
    expOrg: "CITS — Universidad del Magdalena",
    expOrgFull: "Center for Interculturality, Territory and Sustainability",
    expPeriod: "1 year · Present",
    expLocation: "Santa Marta, Colombia",
    expIntro: "The CITS connects Universidad del Magdalena with Indigenous, Afro-descendant and peasant communities across the region, including the Sierra Nevada de Santa Marta, and runs its own projects, events and intercultural classrooms. I build the software the center works with every day: internal management systems and its institutional website.",
    expVisitSite: "Visit the website",
    expPhotoAlt: "Robert at the CITS, Universidad del Magdalena",
    expStatYears: "year with the center",
    expStatSystems: "internal systems built",
    expStatSite: "institutional website live",
    expH1Title: "Internal management systems",
    expH1Desc: "End-to-end tools that replaced manual processes at the center.",
    expH1a: "Attendance & minutes app: QR check-in, follow-up of commitments, Excel and PDF reports, analytics with charts and a calendar.",
    expH1b: "Project manager with a procedures registry: state-based workflow, technical sheet uploads, maps, Word documents and case files.",
    expH2Title: "Institutional website",
    expH2Desc: "The official CITS site, deployed on the University's server: Next.js, TypeScript and Tailwind, with carefully crafted animations and a fully responsive design.",
    expH3Title: "Backend",
    expH3Desc: "Python with Flask and Django, SQLite and Java. Authentication, role-based access, document generation and data exports.",
    expH4Title: "Architecture & quality",
    expH4Desc: "Refactored a monolithic application into modules while preserving its exact behavior, verified with automated tests. Design patterns, best practices, testing and deployment.",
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
    stackFrontend: "Frontend",

    // About
    aboutTitle1: "About",
    aboutTitle2: "Me",
    aboutText: "I'm Robert, a 20-year-old Systems Engineering student from Santa Marta, Colombia. I work as a full stack developer at the CITS of Universidad del Magdalena, and I care most about the backend — building systems that are structured, documented, and built to last. Beyond that, I've worked on academic projects with real-world scope: enterprise backends with security layers, deployed web platforms, and compiler-theory tools. I learn fast, take ownership of my work, and care deeply about code quality and good practices.",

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
    navExperience: "Experiencia",
    navProjects: "Proyectos",
    navStack: "Stack",
    navAbout: "Sobre mí",
    navContact: "Contacto",

    heroLocation: "Santa Marta, Colombia",
    heroTitle: "Estudiante de Ingeniería de Sistemas · Desarrollador Full Stack",
    heroBio: "Construyo aplicaciones web completas con una base sólida de backend — APIs REST, autenticación, roles y diseño de bases de datos — e interfaces cuidadas y responsive. Me importa la arquitectura limpia, la buena documentación y el código mantenible. Actualmente estudio Ingeniería de Sistemas en la Universidad del Magdalena, con un creciente interés en ciencia de datos e ingeniería de datos.",

    expTitle1: "Experiencia",
    expTitle2: "Profesional",
    expRole: "Desarrollador Full Stack",
    expOrg: "CITS — Universidad del Magdalena",
    expOrgFull: "Centro de Interculturalidad, Territorio y Sostenibilidad",
    expPeriod: "1 año · Actualidad",
    expLocation: "Santa Marta, Colombia",
    expIntro: "El CITS articula la relación de la Universidad del Magdalena con comunidades indígenas, afrodescendientes y campesinas de la región, como la Sierra Nevada de Santa Marta, y gestiona sus propios proyectos, eventos y aulas interculturales. Desarrollo el software con el que el centro trabaja a diario: sistemas de gestión interna y su sitio web institucional.",
    expVisitSite: "Visitar el sitio web",
    expPhotoAlt: "Robert en el CITS, Universidad del Magdalena",
    expStatYears: "año con el centro",
    expStatSystems: "sistemas internos desarrollados",
    expStatSite: "sitio institucional publicado",
    expH1Title: "Sistemas de gestión interna",
    expH1Desc: "Herramientas de punta a punta que reemplazaron procesos manuales del centro.",
    expH1a: "App de asistencia y actas: registro por QR, seguimiento de compromisos, informes en Excel y PDF, análisis con gráficas y calendario.",
    expH1b: "Gestor de proyectos con registro de trámites: flujo por estados, carga de fichas técnicas, mapas, documentos Word y expedientes.",
    expH2Title: "Sitio web institucional",
    expH2Desc: "El sitio oficial del CITS, publicado en el servidor de la Universidad: Next.js, TypeScript y Tailwind, con animaciones cuidadas y diseño totalmente responsive.",
    expH3Title: "Backend",
    expH3Desc: "Python con Flask y Django, SQLite y Java. Autenticación, roles, generación de documentos y exportaciones de datos.",
    expH4Title: "Arquitectura y calidad",
    expH4Desc: "Reestructuré una aplicación monolítica en módulos manteniendo exactamente el mismo comportamiento, verificado con pruebas automatizadas. Patrones de diseño, buenas prácticas, pruebas y despliegue.",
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
    stackFrontend: "Frontend",

    aboutTitle1: "Sobre",
    aboutTitle2: "Mí",
    aboutText: "Soy Robert, estudiante de Ingeniería de Sistemas de 20 años en Santa Marta, Colombia. Trabajo como desarrollador full stack en el CITS de la Universidad del Magdalena, y lo que más me apasiona es el backend — construir sistemas estructurados, documentados y hechos para durar. Además, he trabajado en proyectos académicos con alcance real: backends empresariales con capas de seguridad, plataformas web desplegadas y herramientas de teoría de compiladores. Aprendo rápido, me hago responsable de mi trabajo y me importa profundamente la calidad del código y las buenas prácticas.",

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
  const [lang, setLang] = useState<Lang>("es");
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
