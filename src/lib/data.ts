// Todo el contenido del portfolio vive aquí: edita este archivo para cambiar textos.
// Cada texto tiene su versión en inglés (en, el idioma principal) y en español (es).

export type Lang = "en" | "es";
export type T = { en: string; es: string };
const same = (x: string): T => ({ en: x, es: x });

export const profile = {
  name: "Carlos Sánchez",
  fullName: "Carlos Sánchez Hernández",
  role: { en: "Web Developer · Frontend & Full Stack", es: "Desarrollador web · Frontend & Full Stack" },
  location: "Costa Rica",
  email: "carlossanchezher10@gmail.com",
  intro: {
    en: "I build complete web products: polished interfaces, APIs and, lately, tools with AI and blockchain. Right now I'm building Zyphen, an AI automation platform for businesses.",
    es: "Construyo productos web completos: interfaces cuidadas, APIs y, últimamente, herramientas con IA y blockchain. Hoy estoy creando Zyphen, una plataforma de automatización con IA para negocios.",
  },
};

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/carlos-s%C3%A1nchezz" },
  { label: "Instagram", href: "https://www.instagram.com/carlossanchhh/" },
  { label: "GitHub", href: "https://github.com/ceshez" },
];

export const nav = [
  { id: "home", label: { en: "home", es: "inicio" } },
  { id: "skills", label: { en: "skills", es: "habilidades" } },
  { id: "work", label: { en: "work", es: "proyectos" } },
  { id: "experience", label: { en: "experience", es: "trayectoria" } },
  { id: "contact", label: { en: "contact", es: "contacto" } },
];

/** Textos de la interfaz (botones, títulos, etiquetas). */
export const ui = {
  en: {
    seeWork: "See my work",
    contactMe: "Contact me",
    scrollRing: "scroll · see more · scroll · see more ·",
    scrollLabel: "Scroll to skills",
    whatIDo: "What I do",
    myWork: ["My", "Work"],
    filterBy: "Filter by",
    all: "All",
    hover: "hover ↓",
    viewProject: "View project",
    featured: "Featured project",
    openZyphen: "Open the Zyphen project",
    zyphenAlt: "Zyphen — agent at work",
    zyphenMobileAlt: "Zyphen on mobile",
    shotsHint: "screenshots · use ← →",
    demo: "Live demo ↗",
    code: "Code ↗",
    expKicker: "experience",
    expTitle: "Experience & education",
    freelance: "Available for freelance projects",
    pitch1: "Have an exciting project you need help with?",
    pitch2: "Send me an email or reach out on social media.",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menu: "Menu",
    madeWith: "Made with passion by",
    rights: "All rights reserved.",
    backToTop: "Back to top",
    language: "Language",
  },
  es: {
    seeWork: "Ver mi trabajo",
    contactMe: "Contactarme",
    scrollRing: "scroll · ver más · scroll · ver más ·",
    scrollLabel: "Bajar a habilidades",
    whatIDo: "Lo que hago",
    myWork: ["Mi", "Trabajo"],
    filterBy: "Filtrar por",
    all: "Todos",
    hover: "pasa el mouse ↓",
    viewProject: "Ver proyecto",
    featured: "Proyecto destacado",
    openZyphen: "Abrir proyecto Zyphen",
    zyphenAlt: "Zyphen — agente trabajando",
    zyphenMobileAlt: "Zyphen en el móvil",
    shotsHint: "capturas · usa ← →",
    demo: "Ver demo ↗",
    code: "Código ↗",
    expKicker: "trayectoria",
    expTitle: "Experiencia & educación",
    freelance: "Disponible para proyectos freelance",
    pitch1: "¿Tienes un proyecto interesante en el que necesitas ayuda?",
    pitch2: "Escríbeme un correo o contáctame por mis redes.",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    menu: "Menú",
    madeWith: "Hecho con pasión por",
    rights: "Todos los derechos reservados.",
    backToTop: "Volver arriba",
    language: "Idioma",
  },
} satisfies Record<Lang, Record<string, string | string[]>>;

export const expertise = [
  {
    icon: "frontend",
    title: same("Frontend Dev"),
    subtitle: same("React, Next.js"),
    color: "#e4387f",
    text: {
      en: "Fast, accessible interfaces. I care about typography, animation and making everything work just as well on mobile.",
      es: "Interfaces rápidas y accesibles. Cuido la tipografía, las animaciones y que todo funcione igual de bien en el móvil.",
    },
  },
  {
    icon: "backend",
    title: same("Backend & APIs"),
    subtitle: same("Node.js, PostgreSQL"),
    color: "#3b5bdb",
    text: {
      en: "APIs, databases with Prisma, authentication and integrations with WhatsApp, Gmail, HubSpot and Slack.",
      es: "APIs, bases de datos con Prisma, autenticación e integraciones con WhatsApp, Gmail, HubSpot y Slack.",
    },
  },
  {
    icon: "ai",
    title: { en: "AI & Web3", es: "IA & Web3" },
    subtitle: { en: "Agents, Stellar", es: "Agentes, Stellar" },
    color: "#f76707",
    text: {
      en: "AI agents that work with human approval, computer vision and smart contracts on Soroban.",
      es: "Agentes con IA que trabajan con aprobación humana, visión por computadora y contratos inteligentes en Soroban.",
    },
  },
];

export const stack = [
  "TypeScript",
  "JavaScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "Python",
  "Rust",
  "Stellar / Soroban",
  "Git",
  "Figma",
  "Vercel",
];

export const workIntro: T = {
  en: "From AI automations to football analysis with computer vision and smart contracts on Stellar. Personal projects, hackathons and a product of my own on the way.",
  es: "Desde automatizaciones con IA hasta análisis de fútbol con visión por computadora y contratos inteligentes en Stellar. Proyectos personales, hackathons y un producto propio en camino.",
};

export const zyphen = {
  name: "Zyphen",
  tagline: {
    en: "AI automations: describe what you need and Zyphen builds the workflow.",
    es: "Automatizaciones con IA: cuentas qué necesitas y Zyphen arma el workflow.",
  },
  cover: { src: "/zyphen/chat.png", w: 1920, h: 1200 },
  mobile: { src: "/zyphen/movil-chat.png", w: 585, h: 1266 },
};

export type Category = "Web" | "Blockchain" | "AI";
export const categories: Category[] = ["Web", "Blockchain", "AI"];
export const categoryLabel: Record<Category, T> = {
  Web: same("Web"),
  Blockchain: same("Blockchain"),
  AI: { en: "AI", es: "IA" },
};

export type Shot = { src: string; label: T; w: number; h: number };

export type Project = {
  id: string;
  name: string;
  kind: T;
  categories: Category[];
  description: T;
  tech: string[];
  image: { src: string; w: number; h: number; scroll?: boolean };
  wide?: boolean;
  shots?: Shot[];
  link?: string;
  repo?: string;
  status?: T;
  award?: T;
  note?: T;
};

export const projects: Project[] = [
  {
    id: "zyphen",
    name: "Zyphen",
    kind: { en: "Own product · in development", es: "Producto propio · en desarrollo" },
    categories: ["AI", "Web"],
    description: {
      en: "A platform that lets businesses automate tasks by describing them in plain language. The AI builds the workflow, connects apps like WhatsApp, Gmail, HubSpot and Slack, and always asks for approval before sending messages or changing data. I'm building it with a group of friends; I handle the frontend.",
      es: "Una plataforma para que negocios automaticen tareas hablando en lenguaje natural. La IA arma el flujo, conecta apps como WhatsApp, Gmail, HubSpot y Slack, y siempre pide aprobación antes de enviar mensajes o cambiar datos. La construyo junto a un grupo de amigos; yo me encargo del frontend.",
    },
    tech: ["Next.js", "React", "TypeScript", "TanStack Query", "Motion", "Node.js"],
    image: { src: "/zyphen/landing.png", w: 2880, h: 9590, scroll: true },
    wide: true,
    shots: [
      { src: "/zyphen/landing.png", label: same("Landing"), w: 2880, h: 9590 },
      { src: "/zyphen/inicio.png", label: { en: "New automation", es: "Nueva automatización" }, w: 1920, h: 1200 },
      { src: "/zyphen/aprobacion.png", label: { en: "Approval", es: "Aprobación" }, w: 1440, h: 900 },
      { src: "/zyphen/chat.png", label: { en: "Agent at work", es: "Agente trabajando" }, w: 1920, h: 1200 },
      { src: "/zyphen/apps.png", label: same("Apps"), w: 2160, h: 1350 },
      { src: "/zyphen/dashboard.png", label: { en: "Home", es: "Inicio" }, w: 2160, h: 1980 },
    ],
    status: { en: "In development · launching in 2027", es: "En desarrollo · lanzamiento en 2027" },
    note: { en: "Demo screenshots with sample data.", es: "Capturas de la demo con datos de ejemplo." },
  },
  {
    id: "velar",
    name: "Velar",
    kind: same("Blockchain · Stellar"),
    categories: ["Blockchain", "Web"],
    description: {
      en: "Infrastructure for the digital transfer of political party bonds, with real-time traceability and auditing for Costa Rica's electoral tribunal (TSE), parties and citizens. Won first place at the Morpho Studio Bootcamp.",
      es: "Infraestructura para el traspaso digital de bonos de partidos políticos, con trazabilidad y auditoría en tiempo real para el TSE, partidos y ciudadanos. Ganó el primer lugar del Morpho Studio Bootcamp.",
    },
    tech: ["Next.js", "Stellar", "TypeScript"],
    image: { src: "/projects/velar.png", w: 1440, h: 900 },
    shots: [
      { src: "/projects/velar.png", label: same("Landing"), w: 1440, h: 900 },
      { src: "/projects/velar-morpho.png", label: { en: "1st place · Morpho Studio", es: "1er lugar · Morpho Studio" }, w: 1179, h: 625 },
    ],
    award: { en: "1st place · Morpho Studio", es: "1er lugar · Morpho Studio" },
    link: "https://velar-web.vercel.app/",
  },
  {
    id: "drivxis",
    name: "DRIVXIS",
    kind: { en: "AI · Computer vision", es: "IA · Visión por computadora" },
    categories: ["AI", "Web"],
    description: {
      en: "Football match analysis platform: upload the video and get tactical and physical analytics with detection models (YOLO), player and ball tracking, metrics and PDF reports.",
      es: "Plataforma de análisis de partidos de fútbol: subes el video y genera analítica táctica y física con modelos de detección (YOLO), seguimiento de jugadores y balón, métricas y reportes en PDF.",
    },
    tech: ["Next.js", "TypeScript", "Python", "YOLO", "PostgreSQL", "Prisma"],
    image: { src: "/projects/drivxis.png", w: 1440, h: 900 },
    link: "https://drivxis.vercel.app",
    repo: "https://github.com/ceshez/DRIVXIS-Plataforma-de-analisis-de-futbol",
  },
  {
    id: "genio",
    name: "GENIO",
    kind: same("ExpoGenio 2025 · No-code"),
    categories: ["Web"],
    description: {
      en: "Drag & drop website builder for entrepreneurs and small businesses in Costa Rica: add sections, change colors and publish without coding.",
      es: "Creador de sitios web drag & drop para emprendedores y pymes de Costa Rica: agregas secciones, cambias colores y publicas sin programar.",
    },
    tech: ["Next.js", "React", "Prisma", "Puck"],
    image: { src: "/projects/genio.png", w: 1440, h: 900 },
    link: "https://genio-flame.vercel.app",
    repo: "https://github.com/ceshez/ExpoGenio2025",
  },
  {
    id: "la-vaca",
    name: "La Vaca",
    kind: same("Pura Vida Bootcamp · Stellar"),
    categories: ["Blockchain", "Web"],
    description: {
      en: "All-or-nothing crowdfunding on Stellar with a pixel-art cow: the money sits in a contract and can only go where the group agreed; if the goal isn't reached, everyone gets their money back.",
      es: "Crowdfunding todo o nada en Stellar con una vaquita en pixel art: el dinero queda en un contrato y solo puede ir a donde el grupo acordó; si no se llega a la meta, cada quien recupera lo suyo.",
    },
    tech: ["Rust", "Soroban", "TypeScript", "USDC"],
    image: { src: "/projects/la-vaca.png", w: 1440, h: 900 },
    link: "https://ceshez.github.io/la-vaca/",
    repo: "https://github.com/ceshez/la-vaca",
  },
];

export type TimelineItem = {
  title: T;
  place: T;
  date: T;
  text: T;
  tags: T[];
  highlight?: boolean;
  image?: { src: string; w: number; h: number; alt: T };
};

export const timeline: TimelineItem[] = [
  {
    title: { en: "Frontend Developer", es: "Desarrollador Frontend" },
    place: same("Zyphen"),
    date: { en: "2026 — Present", es: "2026 — Presente" },
    text: {
      en: "A product I'm building with a group of friends: an AI automation platform for businesses, launching in 2027.",
      es: "Proyecto propio que construyo junto a un grupo de amigos: una plataforma de automatización con IA para negocios que saldrá al mercado en 2027.",
    },
    tags: [same("Next.js"), same("TypeScript"), { en: "AI", es: "IA" }],
  },
  {
    title: { en: "Bachelor's Degree in Data Science", es: "Bachillerato en Ciencia de Datos" },
    place: same("LEAD University"),
    date: { en: "Enrolled · Dec 2026", es: "Matriculado · Dic 2026" },
    text: {
      en: "I enrolled in a Bachelor's Degree in Data Science to go deeper into data, databases and AI.",
      es: "Me matriculé en el bachillerato en Ciencia de Datos para profundizar en datos, bases de datos e IA.",
    },
    tags: [{ en: "Education", es: "Educación" }, { en: "Data Science", es: "Ciencia de Datos" }],
  },
  {
    title: same("LRPM Tech Schoolers Program"),
    place: same("Amazon"),
    date: { en: "Oct — Dec 2026", es: "Oct — Dic 2026" },
    text: {
      en: "Launch Readiness Program Management at Amazon Prime Video. I built a Chrome extension that downloads only correctly named channel image assets, saving about 20 minutes per channel, and an internal tools hub with real-time updates and global search. I also did QA testing for channel launches like LATAM5: I created 114 test accounts and validated the full flow from sign-up through payment to playback.",
      es: "Launch Readiness Program Management en Amazon Prime Video. Hice una extensión de Chrome que descarga solo las imágenes de canal con el nombre correcto, ahorrando unos 20 minutos por canal, y un repositorio de herramientas internas con actualizaciones en tiempo real y búsqueda global. También hice QA testing para lanzamientos de canales como LATAM5: creé 114 cuentas de prueba y validé el flujo completo, desde el registro y el pago hasta la reproducción.",
    },
    tags: [same("QA Testing"), same("Chrome Extension"), same("React"), same("TypeScript"), same("Supabase")],
  },
  {
    title: { en: "Web Development Technician", es: "Técnico en Desarrollo Web" },
    place: same("Colegio Técnico Don Bosco"),
    date: { en: "Dec 2026", es: "Dic 2026" },
    text: {
      en: "I graduated as a web development technician: programming, databases, interface design and real projects.",
      es: "Me gradué como técnico en desarrollo web: programación, bases de datos, diseño de interfaces y proyectos reales.",
    },
    tags: [{ en: "Education", es: "Educación" }],
  },
  {
    title: { en: "1st place", es: "1er lugar" },
    place: same("Morpho Studio Bootcamp"),
    date: same("2026"),
    text: {
      en: "With Velar we won first place at the bootcamp: blockchain traceability for the issuance of political party bonds.",
      es: "Con Velar ganamos el primer lugar del bootcamp: trazabilidad en blockchain para la emisión de bonos de partidos políticos.",
    },
    tags: [same("Stellar"), same("Velar")],
    highlight: true,
    image: {
      src: "/projects/velar-morpho.png",
      w: 1179,
      h: 625,
      alt: {
        en: "Morpho Studio winners podium with Velar in first place",
        es: "Podio de ganadores de Morpho Studio con Velar en primer lugar",
      },
    },
  },
  {
    title: same("Hackathons & bootcamps"),
    place: { en: "Stellar ecosystem", es: "Ecosistema Stellar" },
    date: same("2026"),
    text: {
      en: "Throughout 2026 I took part in several hackathons and bootcamps, building products as a team on tight deadlines, like La Vaca and Velar.",
      es: "Durante todo 2026 participé en varias hackathons y bootcamps construyendo productos en equipo y en poco tiempo, como La Vaca y Velar.",
    },
    tags: [same("Web3"), { en: "Teamwork", es: "Trabajo en equipo" }],
  },
  {
    title: same("GENIO"),
    place: same("ExpoGenio 2025"),
    date: same("2025"),
    text: {
      en: "I built GENIO, a visual website builder for small businesses in Costa Rica, and presented it at ExpoGenio 2025.",
      es: "Creé GENIO, un constructor visual de sitios web para pymes de Costa Rica, y lo presenté en ExpoGenio 2025.",
    },
    tags: [same("Next.js"), same("No-code")],
  },
];

/** Bloques de color del footer. */
export const footerBlocks: { icon: "chat" | "clock" | "code"; color: string; tall?: boolean; title: T; text: T; by: T; sub: T }[] = [
  {
    icon: "chat",
    color: "bg-[#bc62f6]",
    tall: true,
    title: { en: "How I work", es: "Cómo trabajo" },
    text: {
      en: "I start by understanding the problem, then I write the code. I keep you posted at every step, deliver on time and take care of every detail of the interface, on mobile too.",
      es: "Primero entiendo el problema y después escribo el código. Te mantengo al tanto en cada paso, entrego a tiempo y cuido cada detalle de la interfaz, también en el móvil.",
    },
    by: { en: "Freelance · Remote", es: "Freelance · Remoto" },
    sub: { en: "Websites, landing pages and web apps", es: "Sitios web, landing pages y apps web" },
  },
  {
    icon: "clock",
    color: "bg-[#0a6be3]",
    title: { en: "Quick reply", es: "Respuesta rápida" },
    text: { en: "I reply in less than 24 hours.", es: "Te respondo en menos de 24 horas." },
    by: same("Costa Rica"),
    sub: { en: "Costa Rica time (GMT-6)", es: "Hora de Costa Rica (GMT-6)" },
  },
  {
    icon: "code",
    color: "bg-[#9844e2]",
    title: { en: "My stack", es: "Mi stack" },
    text: {
      en: "Next.js, React, TypeScript, Node.js, PostgreSQL and Tailwind CSS.",
      es: "Next.js, React, TypeScript, Node.js, PostgreSQL y Tailwind CSS.",
    },
    by: same("Frontend & Full Stack"),
    sub: { en: "AI and Web3 when the project calls for it", es: "IA y Web3 cuando el proyecto lo pide" },
  },
];
