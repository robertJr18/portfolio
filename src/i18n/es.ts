export const es = {
  nav: {
    services: "Servicios",
    work: "Trabajos",
    experience: "Experiencia",
    about: "Sobre mí",
    contact: "Contacto",
    cta: "Solicitar",
    menu: "Menú",
    sections: "Secciones",
    home: "Ir al inicio",
    skip: "Saltar al contenido",
    language: "Switch to English",
  },
  hero: {
    title: ["¿Qué necesitas", "crear?"],
    intro: "Soy Robert. Hago páginas web y sistemas a medida, y los mantengo funcionando.",
    cta: "Cuéntame tu proyecto",
    hint: "Enciéndelo con el botón",
    press: "Pulsa aquí",
    nextWallpaper: "Cambiar el fondo de pantalla",
    powerOn: "Encender el portátil",
    powerOff: "Suspender el portátil",
    wave: "Saludar a Robert",
  },
  services: {
    title: "Dime el problema y yo me encargo",
    ask: "Pedir esto",
    includes: "Incluye",
    items: {
      web: {
        short: "Una página web",
        title: "Necesito una página web",
        text: "Una página clara que muestra lo que haces, carga rápido y facilita que te escriban.",
        includes: ["Diseño hecho para ti", "Textos ordenados contigo", "Sitio seguro y protegido"],
      },
      system: {
        short: "Dejar el Excel",
        title: "Quiero dejar el Excel",
        text: "Un solo lugar para registrar ventas, inventario, citas o lo que manejes, y encontrarlo al instante.",
        includes: ["Usuarios con permisos", "Reportes en Excel y PDF", "Hecho a tu forma de trabajar"],
      },
      care: {
        short: "Cuidar mi web",
        title: "Mi web necesita cuidados",
        text: "Reviso la web que ya tienes, corrijo lo que falla y la mantengo al día. Si quieres cambiar algo, me escribes.",
        includes: ["Copias de seguridad", "Actualizaciones y arreglos", "Mejoras de velocidad"],
      },
      connect: {
        short: "Conectar mis apps",
        title: "Mis programas no se hablan",
        text: "Hago que compartan datos solos. Lo que registras en uno aparece en el otro, sin copiar y pegar.",
        includes: ["Integraciones entre programas", "Tareas automáticas", "Guía de uso sencilla"],
      },
    },
  },
  work: {
    title: "Trabajos que puedes revisar",
    visit: "Visitar el sitio",
    code: "Ver código",
    more: { title: "Hay más en mi GitHub", text: "Visita mi perfil y conoce mis proyectos publicados.", cta: "Visitar mi GitHub" },
    items: {
      cits: {
        name: "Sitio web del CITS",
        text: "El sitio oficial del Centro de Interculturalidad, Territorio y Sostenibilidad de la Universidad del Magdalena. También desarrollo en Python sus sistemas internos.",
        alt: "Portada del sitio web del CITS, con casas tradicionales de la Sierra Nevada",
      },
      serbousek: {
        name: "Serbousek Claims",
        text: "La web de una abogada que reclama a las aseguradoras. Explica sus servicios en español y en inglés, tiene blog y deja el contacto siempre a un toque.",
        alt: "Portada del sitio web de Aylin Serbousek, abogada",
      },
      samarian: {
        tag: "Proyecto en equipo",
        text: "Plataforma de turismo sostenible para Santa Marta, con una arquitectura basada en servicios. Trabajé en las cuentas internas, los indicadores y el control que avisa cuando unos prestadores reciben más visibilidad que otros.",
        alt: "Página de inicio de Samarian Tour",
      },
      logistics: {
        tag: "Proyecto en equipo",
        text: "Planifica rutas de entrega y gestiona la flota. Me encargué del módulo de vehículos y de que el conductor pueda trabajar sin conexión.",
        alt: "Prototipo del panel de rutas de LogisticsRoutes",
      },
    },
  },
  clients: { title: "Han contado con mi trabajo", placeholder: "Tu logo aquí" },
  compare: {
    title: "Compara antes de elegir",
    intro: "Esto es lo que cambia al trabajar conmigo.",
    topic: "Aspecto",
    levels: ["Punto débil", "Bien", "Destaca"],
    options: ["Conmigo", "Una agencia", "Una plantilla que montas tú"],
    // Cada celda: nivel (2 destaca, 1 bien, 0 punto débil) y texto
    rows: [
      {
        topic: "Trato",
        cells: [
          [2, "Hablas directo con quien programa tu proyecto"],
          [0, "Sueles hablar con un intermediario, no con quien lo hace"],
          [0, "Soporte general que no conoce tu negocio"],
        ],
      },
      {
        topic: "Diseño",
        cells: [
          [2, "Hecho para tu negocio"],
          [2, "Hecho para tu negocio, con equipo de diseño"],
          [1, "Bonito desde el inicio, aunque parecido al de otros"],
        ],
      },
      {
        topic: "Sistemas a medida",
        cells: [
          [2, "Sí, hechos para tu forma de trabajar"],
          [2, "Sí, incluso muy grandes"],
          [0, "Solo lo que permitan sus extensiones"],
        ],
      },
      {
        topic: "Tamaño del proyecto",
        cells: [
          [1, "Ideal para proyectos pequeños y medianos"],
          [2, "Pueden con proyectos muy grandes"],
          [0, "Puede quedarse corta cuando tu negocio crece"],
        ],
      },
      {
        topic: "Cambios después",
        cells: [
          [2, "Me escribes y lo hago yo, que ya conozco tu web"],
          [0, "Pueden pasar por turnos y nuevas cotizaciones"],
          [1, "Los haces tú cuando quieras, si tienes tiempo"],
        ],
      },
      {
        topic: "Para empezar",
        cells: [
          [1, "Una conversación y una propuesta clara"],
          [0, "Suele llevar más reuniones y trámites"],
          [2, "Puedes publicar algo el mismo día"],
        ],
      },
      {
        topic: "Precio",
        cells: [
          [2, "Se ajusta a tu presupuesto"],
          [0, "Suele ser la opción más cara"],
          [1, "Barata al inicio, pero los planes y extensiones van sumando"],
        ],
      },
    ] as { topic: string; cells: [level: number, text: string][] }[],
  },
  experience: {
    title: ["Un año creando", "software que se", "usa a diario"],
    cta: "Desbloquear el mío",
    unlock: "Quiero uno así",
    showcase: {
      lawyer: "Landing page",
      registry: "Sistema de trámites",
      attendance: "Administración interna",
      institution: "Sitio web profesional",
    },
    hiring: "¿Buscas a alguien para tu equipo?",
    portfolio: "Ver mi portafolio",
    stackTitle: "Con qué trabajo",
    stack: { backend: "Backend", frontend: "Frontend", data: "Bases de datos", tools: "Herramientas" },
  },
  about: {
    title: "Hola, soy Robert",
    text: [
      "Tengo 20 años, soy de Colombia y me apasiona el desarrollo de software.",
      "Me gusta tomar un problema enredado y convertirlo en algo sencillo de usar. Lo que más disfruto es el backend, esa parte que nadie ve y que hace que todo lo demás funcione.",
      "Mi misión es entregarte un producto con el que te sientas satisfecho, y que uses con gusto todos los días.",
    ],
    alt: "Robert González con camisa blanca y brazos cruzados",
  },
  contact: {
    cta: "Solicitar un servicio",
    title: "¿Prefieres escribirme?",
    intro: "Elige dos cosas y el mensaje se escribe solo.",
    need: "¿Qué necesitas?",
    job: "Ofrecerte empleo",
    when: "¿Para cuándo?",
    timing: { now: "Lo antes posible", month: "En uno o dos meses", exploring: "Solo estoy averiguando" },
    preview: "Tu mensaje",
    email: "Enviar por correo",
    whatsapp: "Enviar por WhatsApp",
    copy: "Copiar mensaje",
    copied: "Mensaje copiado",
    copyFailed: "No se pudo copiar",
    direct: "O escríbeme directo a",
    copyEmail: "Copiar el correo",
    emailCopied: "Correo copiado",
  },
  request: {
    title: "Cuéntame qué necesitas",
    intro: "Son cuatro preguntas y toma menos de un minuto.",
    chat: "Prefiero escribirte por WhatsApp",
    hiring: "Busco a alguien para mi equipo",
    several: "Puedes elegir varias.",
    next: "Continuar",
    back: "Pregunta anterior",
    progress: "Avance de la encuesta",
    home: "Volver al inicio",
    // `short` es el nombre de la respuesta en el resumen que recibe Robert
    steps: {
      need: {
        title: "¿Qué necesitas?",
        short: "Necesita",
        options: { web: "Una página web", system: "Un sistema para dejar el Excel", care: "Que cuides mi web", connect: "Conectar mis programas", unsure: "No estoy seguro, oriéntame" },
      },
      web: {
        title: "¿Cómo te encuentran hoy en internet?",
        short: "Hoy tiene",
        options: { none: "Todavía no aparezco", social: "Solo por redes sociales", old: "Tengo una web y quiero otra" },
      },
      system: {
        title: "¿Dónde llevas esa información hoy?",
        short: "Hoy la lleva en",
        options: { paper: "En papel o cuadernos", excel: "En Excel o Google Sheets", software: "En un programa que se quedó corto" },
      },
      care: {
        title: "¿Qué pasa con tu web?",
        short: "Su web",
        options: { outdated: "Está desactualizada", broken: "Falla o va lenta", changes: "Quiero agregarle cosas" },
      },
      connect: {
        title: "¿Qué quieres conectar?",
        short: "Quiere conectar",
        options: { sheets: "Excel o Google Sheets", billing: "Facturación o contabilidad", messages: "WhatsApp o correo", other: "Otro programa" },
      },
      unsure: {
        title: "¿Qué te gustaría mejorar?",
        short: "Quiere mejorar",
        options: { clients: "Que lleguen más clientes", time: "Perder menos tiempo", order: "Tener todo en orden" },
      },
      timing: {
        title: "¿Para cuándo lo necesitas?",
        short: "Plazo",
        options: { now: "Lo antes posible", month: "En uno o dos meses", exploring: "Solo estoy averiguando" },
      },
    },
    contact: {
      title: "¿A dónde te respondo?",
      name: "Tu nombre",
      email: "Correo",
      whatsapp: "WhatsApp",
      details: "Algo más que deba saber",
      detailsHint: "Tu negocio, un enlace o lo que quieras contarme",
      optional: "(opcional)",
      nameError: "Escribe tu nombre.",
      emailError: "Escribe un correo válido.",
      whatsappError: "Escribe un número válido o déjalo vacío.",
      send: "Enviar solicitud",
      sending: "Enviando…",
      privacy: "Uso tus datos solo para responderte.",
    },
    done: {
      sent: { title: "Recibido, gracias", text: "Ya tengo tu solicitud. La reviso y te respondo al contacto que dejaste." },
      manual: { title: "Tu solicitud está lista", text: "Solo falta enviarla. Elige por dónde y el texto va incluido." },
      failed: { title: "No se pudo enviar", text: "Falló la conexión, pero tus respuestas siguen aquí. Envíalas por donde prefieras." },
    },
  },
  portfolio: {
    role: "Desarrollador full stack con enfoque en backend",
    intro: [
      "Construyo aplicaciones web completas con una base sólida de backend, con APIs REST, autenticación, roles y diseño de bases de datos, e interfaces cuidadas que se entienden a la primera.",
      "He desarrollado software para el CITS de la Universidad del Magdalena. Me importa la arquitectura limpia, la buena documentación y el código fácil de mantener, y cada vez me interesa más la ingeniería de datos.",
    ],
    mine: "Hice",
    site: "Ver el sitio",
    code: "Ver código",
    experience: {
      title: "Experiencia",
      role: "Desarrollador de software",
      org: "Ayudantía en el CITS, Universidad del Magdalena. 2026",
      items: {
        registry: {
          name: "Sistema de registro de proyectos",
          did: [
            "Amplié un gestor existente hasta cubrir un trámite de siete etapas, con página pública para solicitar y panel interno para gestionar.",
            "Lee fichas en Excel, genera documentos en Word y muestra los sitios en un mapa.",
            "Pasé de 35 a 70 pruebas automáticas que recorren el trámite completo.",
          ],
        },
        attendance: {
          name: "Aplicación de asistencia y gestión",
          did: [
            "Dividí una aplicación existente de 9.888 líneas en un solo archivo en 25 módulos, sin cambiar lo que hace.",
            "Escribí un probador que comparó 1.405 pantallas y acciones entre la versión original y la nueva, con cero diferencias.",
            "Corregí siete errores, entre ellos uno que podía borrar compromisos sin avisar, y la publiqué conservando todos los datos.",
          ],
        },
        site: {
          name: "Sitio web del CITS",
          did: [
            "Llevé a código el diseño del equipo en Figma y lo adapté a computador, tableta y celular.",
            "Separé el contenido del diseño para que agregar un proyecto o un evento no obligue a tocar la interfaz.",
          ],
        },
      },
    },
    projects: {
      title: "Proyectos",
      items: {
        samarian: {
          what: "Plataforma de turismo sostenible con tres servicios y arquitectura hexagonal, hecha entre cuatro personas.",
          mine: "las cuentas internas, los indicadores de gestión y la revisión diaria que avisa si unos prestadores reciben más visibilidad que otros, con sus pruebas y contratos de API.",
        },
        logistics: {
          what: "Planificación de rutas de entrega y flota, hecha entre cuatro personas e integrada con los módulos de otros dos equipos.",
          mine: "el módulo de vehículos de punta a punta y el modo sin conexión del conductor, que guarda las entregas en el celular y las envía al volver la señal.",
        },
        serbousek: { what: "Sitio web en español e inglés para una abogada, con blog. En línea.", mine: "" },
        bus: { what: "Backend de una empresa de buses, con pasajes por tramos, equipaje y encomiendas. En equipo.", mine: "gran parte de los servicios, los controladores y sus pruebas." },
        coffee: { name: "Detección de plaga en hojas de café", what: "Compara seis modelos que reconocen lesiones en fotos. El mejor, una red neuronal, logró un F1 de 0,94 en la prueba más exigente. En equipo.", mine: "la comparación de los modelos y el informe final." },
        parser: { what: "Lee expresiones matemáticas, las evalúa y dibuja su árbol. En equipo.", mine: "" },
        lexer: { what: "Analizador léxico que reconoce los elementos de un programa en C. Proyecto individual.", mine: "" },
      },
    },
    hire: {
      title: "¿Buscas a alguien para tu equipo?",
      text: "Unirme a un equipo es mi prioridad. También hago proyectos por mi cuenta, y los acomodo a mi trabajo.",
      write: "Escribirme",
    },
  },
  cv: { download: "Descargar CV", request: "Pedir mi CV", subject: "Solicitud de CV", body: "Hola Robert, me gustaría recibir tu CV." },
  brief: {
    subject: "Quiero hablar de un proyecto",
    jobSubject: "Oportunidad de empleo",
    hello: "Hola Robert",
    need: {
      web: "Necesito una página web.",
      system: "Necesito un sistema para dejar de hacer las cosas a mano.",
      care: "Ya tengo una web y necesito mantenimiento.",
      connect: "Necesito conectar o automatizar mis herramientas.",
      job: "Vi tu portfolio y quiero hablarte de una oportunidad de empleo.",
    },
    timing: {
      now: "Me gustaría empezar lo antes posible.",
      month: "Me gustaría tenerlo en uno o dos meses.",
      exploring: "Por ahora solo estoy averiguando.",
    },
    close: "¿Podemos hablar?",
  },
  footer: { closing: "¿Hablamos de lo que necesitas?", explore: "Explorar", networks: "Enlaces", portfolio: "Portafolio para empleo", top: "Volver arriba", place: "Hecho en Colombia" },
  notFound: { title: "Esta página no existe", back: "Volver al inicio" },
};

export type Dictionary = typeof es;
