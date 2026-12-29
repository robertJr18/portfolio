import type { Dictionary } from "./es";

export const en: Dictionary = {
  nav: {
    services: "Services",
    work: "Work",
    experience: "Experience",
    about: "About",
    contact: "Contact",
    cta: "Get started",
    menu: "Menu",
    sections: "Sections",
    home: "Go to top",
    skip: "Skip to content",
    language: "Cambiar a español",
  },
  hero: {
    title: ["What do you", "want to build?"],
    intro: "I'm Robert. I build websites and custom systems, and I keep them running.",
    cta: "Tell me about your project",
    hint: "Press the power button",
    press: "Press here",
    nextWallpaper: "Change the wallpaper",
    powerOn: "Turn the laptop on",
    powerOff: "Put the laptop to sleep",
    wave: "Wave at Robert",
  },
  services: {
    title: "Tell me the problem, I'll take it from there",
    ask: "Ask for this",
    includes: "Includes",
    items: {
      web: {
        short: "A website",
        title: "I need a website",
        text: "A clear site that shows what you do, loads fast and makes it easy to contact you.",
        includes: ["Design made for you", "Copy organized with you", "Safe and protected site"],
      },
      system: {
        short: "To leave Excel",
        title: "I want to leave Excel behind",
        text: "One place to record sales, inventory, appointments or whatever you handle, and find it instantly.",
        includes: ["Users with permissions", "Excel and PDF reports", "Built around how you work"],
      },
      care: {
        short: "Care for my site",
        title: "My website needs some care",
        text: "I review the site you already have, fix what's failing and keep it up to date. If you want a change, just write to me.",
        includes: ["Backups", "Updates and fixes", "Speed improvements"],
      },
      connect: {
        short: "To connect my apps",
        title: "My tools don't talk to each other",
        text: "I make them share data on their own. What you enter in one shows up in the other, with no copy and paste.",
        includes: ["Integrations between tools", "Automated tasks", "Simple how-to guide"],
      },
    },
  },
  work: {
    title: "Work you can check for yourself",
    visit: "Visit the site",
    code: "View code",
    more: { title: "There's more on my GitHub", text: "Visit my profile and see my published projects.", cta: "Visit my GitHub" },
    items: {
      cits: {
        name: "CITS website",
        text: "The official site of the Center for Interculturality, Territory and Sustainability at Universidad del Magdalena. I also develop its internal systems in Python.",
        alt: "CITS website home page showing traditional houses in the Sierra Nevada",
      },
      serbousek: {
        name: "Serbousek Claims",
        text: "The website of a lawyer who takes on insurance companies. It explains her services in Spanish and English, has a blog and keeps contact one tap away.",
        alt: "Home page of the website of lawyer Aylin Serbousek",
      },
      samarian: {
        tag: "Team project",
        text: "Sustainable tourism platform for Santa Marta, with a service-based architecture. I worked on internal accounts, indicators, and the check that warns when some providers get more visibility than others.",
        alt: "Samarian Tour home page",
      },
      logistics: {
        tag: "Team project",
        text: "Plans delivery routes and manages the fleet. I built the vehicles module and the offline mode for drivers.",
        alt: "Prototype of the LogisticsRoutes dispatch panel",
      },
    },
  },
  clients: { title: "They have relied on my work", placeholder: "Your logo here" },
  compare: {
    title: "Compare before you choose",
    intro: "This is what changes when you work with me.",
    topic: "Topic",
    levels: ["Weak point", "Good", "Stands out"],
    options: ["With me", "An agency", "A template you set up"],
    // Cada celda: nivel (2 destaca, 1 bien, 0 punto débil) y texto
    rows: [
      {
        topic: "Communication",
        cells: [
          [2, "You talk directly with the person coding your project"],
          [0, "You often talk to a go-between, not the person doing it"],
          [0, "General support that doesn't know your business"],
        ],
      },
      {
        topic: "Design",
        cells: [
          [2, "Made for your business"],
          [2, "Made for your business, with a design team"],
          [1, "Good-looking from the start, though similar to others"],
        ],
      },
      {
        topic: "Custom systems",
        cells: [
          [2, "Yes, built around how you work"],
          [2, "Yes, even very large ones"],
          [0, "Only what its extensions allow"],
        ],
      },
      {
        topic: "Project size",
        cells: [
          [1, "Ideal for small and medium projects"],
          [2, "Can take on very large projects"],
          [0, "May fall short as your business grows"],
        ],
      },
      {
        topic: "Later changes",
        cells: [
          [2, "You write to me and I do it, already knowing your site"],
          [0, "May go through queues and new quotes"],
          [1, "You make them whenever you like, if you have time"],
        ],
      },
      {
        topic: "Getting started",
        cells: [
          [1, "One conversation and a clear proposal"],
          [0, "Usually takes more meetings and paperwork"],
          [2, "You can publish something the same day"],
        ],
      },
      {
        topic: "Price",
        cells: [
          [2, "Fits your budget"],
          [0, "Usually the most expensive option"],
          [1, "Cheap at first, but plans and extensions add up"],
        ],
      },
    ] as { topic: string; cells: [level: number, text: string][] }[],
  },
  experience: {
    title: ["One year building", "software people", "use every day"],
    cta: "Unlock mine",
    unlock: "I want one like this",
    showcase: {
      lawyer: "Landing page",
      registry: "Application system",
      attendance: "Internal administration",
      institution: "Professional website",
    },
    hiring: "Looking for someone for your team?",
    portfolio: "See my portfolio",
    stackTitle: "What I work with",
    stack: { backend: "Backend", frontend: "Frontend", data: "Databases", tools: "Tools" },
  },
  about: {
    title: "Hi, I'm Robert",
    text: [
      "I'm 20, I'm from Colombia and I'm passionate about software development.",
      "I like taking a tangled problem and turning it into something simple to use. What I enjoy most is the backend, the part nobody sees that makes everything else work.",
      "My mission is to deliver a product you're satisfied with, and that you enjoy using every day.",
    ],
    alt: "Robert González in a white shirt with arms crossed",
  },
  contact: {
    cta: "Request a service",
    title: "Rather write to me?",
    intro: "Pick two things and the message writes itself.",
    need: "What do you need?",
    job: "To offer you a job",
    when: "By when?",
    timing: { now: "As soon as possible", month: "In a month or two", exploring: "Just looking around" },
    preview: "Your message",
    email: "Send by email",
    whatsapp: "Send on WhatsApp",
    copy: "Copy message",
    copied: "Message copied",
    copyFailed: "Couldn't copy",
    direct: "Or write to me directly at",
    copyEmail: "Copy the email",
    emailCopied: "Email copied",
  },
  request: {
    title: "Tell me what you need",
    intro: "Four questions, less than a minute.",
    chat: "I'd rather message you on WhatsApp",
    hiring: "I'm looking for someone for my team",
    several: "You can choose more than one.",
    next: "Continue",
    back: "Previous question",
    progress: "Survey progress",
    home: "Back to home",
    steps: {
      need: {
        title: "What do you need?",
        short: "Needs",
        options: { web: "A website", system: "A system to replace Excel", care: "Someone to care for my site", connect: "To connect my tools", unsure: "Not sure, please guide me" },
      },
      web: {
        title: "How do people find you online today?",
        short: "Has today",
        options: { none: "They can't yet", social: "Only on social media", old: "I have a site and want a new one" },
      },
      system: {
        title: "Where do you keep that information today?",
        short: "Keeps it in",
        options: { paper: "On paper or notebooks", excel: "In Excel or Google Sheets", software: "In software that fell short" },
      },
      care: {
        title: "What's going on with your site?",
        short: "Their site",
        options: { outdated: "It's out of date", broken: "It fails or is slow", changes: "I want to add things" },
      },
      connect: {
        title: "What do you want to connect?",
        short: "Wants to connect",
        options: { sheets: "Excel or Google Sheets", billing: "Billing or accounting", messages: "WhatsApp or email", other: "Another program" },
      },
      unsure: {
        title: "What would you like to improve?",
        short: "Wants to improve",
        options: { clients: "Get more clients", time: "Waste less time", order: "Have everything in order" },
      },
      timing: {
        title: "When do you need it?",
        short: "Timing",
        options: { now: "As soon as possible", month: "In a month or two", exploring: "Just looking around" },
      },
    },
    contact: {
      title: "Where should I reply?",
      name: "Your name",
      email: "Email",
      whatsapp: "WhatsApp",
      details: "Anything else I should know",
      detailsHint: "Your business, a link or whatever you want to tell me",
      optional: "(optional)",
      nameError: "Enter your name.",
      emailError: "Enter a valid email.",
      whatsappError: "Enter a valid number or leave it empty.",
      send: "Send request",
      sending: "Sending…",
      privacy: "I only use your details to reply to you.",
    },
    done: {
      sent: { title: "Got it, thank you", text: "I have your request. I'll review it and reply to the contact you left." },
      manual: { title: "Your request is ready", text: "All that's left is sending it. Choose how, and the text is included." },
      failed: { title: "It couldn't be sent", text: "The connection failed, but your answers are still here. Send them whichever way you prefer." },
    },
  },
  portfolio: {
    role: "Full stack developer focused on backend",
    intro: [
      "I build complete web applications with a strong backend foundation, with REST APIs, authentication, roles and database design, and polished interfaces that make sense at first glance.",
      "I have developed software for the CITS at Universidad del Magdalena. I care about clean architecture, good documentation and maintainable code, and I am increasingly interested in data engineering.",
    ],
    mine: "I built",
    site: "Visit the site",
    code: "View code",
    experience: {
      title: "Experience",
      role: "Software developer",
      org: "Student assistantship at the CITS, Universidad del Magdalena. 2026",
      items: {
        registry: {
          name: "Project registration system",
          did: [
            "Extended an existing manager to cover a seven-stage procedure, with a public page for requests and an internal panel to manage them.",
            "It reads Excel forms, generates Word documents and shows the sites on a map.",
            "Went from 35 to 70 automated tests that walk through the whole procedure.",
          ],
        },
        attendance: {
          name: "Attendance and management app",
          did: [
            "Split an existing 9,888-line single-file application into 25 modules without changing what it does.",
            "Wrote a tester that compared 1,405 screens and actions between the original and new versions, with zero differences.",
            "Fixed seven bugs, including one that could silently delete commitments, and released it keeping all the data.",
          ],
        },
        site: {
          name: "CITS website",
          did: [
            "Turned the team's Figma design into code and adapted it to desktop, tablet and phone.",
            "Separated content from design so that adding a project or an event doesn't mean touching the interface.",
          ],
        },
      },
    },
    projects: {
      title: "Projects",
      items: {
        samarian: {
          what: "Sustainable tourism platform with three services and hexagonal architecture, built by four people.",
          mine: "internal accounts, management indicators, and the daily check that warns when some providers get more visibility than others, with their tests and API contracts.",
        },
        logistics: {
          what: "Delivery route and fleet planning, built by four people and integrated with modules from two other teams.",
          mine: "the vehicles module end to end, and the driver's offline mode, which stores deliveries on the phone and sends them when the signal returns.",
        },
        serbousek: { what: "Website in Spanish and English for a lawyer, with a blog. Live.", mine: "" },
        bus: { what: "Backend for a bus company, with tickets by leg, luggage and parcels. Team project.", mine: "much of the services, the controllers and their tests." },
        coffee: { name: "Pest detection on coffee leaves", what: "Compares six models that recognize lesions in photos. The best one, a neural network, reached an F1 of 0.94 on the hardest test. Team project.", mine: "the model comparison and the final report." },
        parser: { what: "Reads math expressions, evaluates them and draws their tree. Team project.", mine: "" },
        lexer: { what: "Lexical analyzer that recognizes the elements of a C program. Individual project.", mine: "" },
      },
    },
    hire: {
      title: "Looking for someone for your team?",
      text: "Joining a team is my priority. I also take on projects of my own, and I fit them around my job.",
      write: "Write to me",
    },
  },
  cv: { download: "Download CV", request: "Request my CV", subject: "CV request", body: "Hi Robert, I'd like to receive your CV." },
  brief: {
    subject: "I'd like to talk about a project",
    jobSubject: "Job opportunity",
    hello: "Hi Robert",
    need: {
      web: "I need a website.",
      system: "I need a system so I can stop doing things by hand.",
      care: "I already have a website and need maintenance.",
      connect: "I need to connect or automate my tools.",
      job: "I saw your portfolio and want to talk about a job opportunity.",
    },
    timing: {
      now: "I'd like to start as soon as possible.",
      month: "I'd like to have it in a month or two.",
      exploring: "For now I'm just looking around.",
    },
    close: "Can we talk?",
  },
  footer: { closing: "Shall we talk about what you need?", explore: "Explore", networks: "Links", portfolio: "Portfolio for employers", top: "Back to top", place: "Made in Colombia" },
  notFound: { title: "This page doesn't exist", back: "Back to home" },
};
