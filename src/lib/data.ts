// Todo el contenido del portfolio vive aquí: edita este archivo para cambiar textos.

export const profile = {
  name: "Carlos Sánchez",
  fullName: "Carlos Sánchez Hernández",
  logo: "carlos",
  role: "Desarrollador web · Frontend & Full Stack",
  location: "Costa Rica",
  email: "carlossanchezher10@gmail.com",
  intro:
    "Construyo productos web completos: interfaces cuidadas, APIs y, últimamente, herramientas con IA y blockchain. Hoy estoy creando Zyphen, una plataforma de automatización con IA para negocios.",
};

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/carlos-s%C3%A1nchezz" },
  { label: "Instagram", href: "https://www.instagram.com/carlossanchhh/" },
  { label: "GitHub", href: "https://github.com/ceshez" },
];

export const nav = [
  { id: "inicio", label: "inicio" },
  { id: "habilidades", label: "habilidades" },
  { id: "proyectos", label: "proyectos" },
  { id: "trayectoria", label: "trayectoria" },
  { id: "contacto", label: "contacto" },
];

export const expertise = [
  {
    icon: "frontend",
    title: "Frontend Dev",
    subtitle: "React, Next.js",
    color: "#e4387f",
    text: "Interfaces rápidas y accesibles. Cuido la tipografía, las animaciones y que todo funcione igual de bien en el móvil.",
  },
  {
    icon: "backend",
    title: "Backend & APIs",
    subtitle: "Node.js, PostgreSQL",
    color: "#3b5bdb",
    text: "APIs, bases de datos con Prisma, autenticación e integraciones con WhatsApp, Gmail, HubSpot y Slack.",
  },
  {
    icon: "ai",
    title: "IA & Web3",
    subtitle: "Agentes, Stellar",
    color: "#f76707",
    text: "Agentes con IA que trabajan con aprobación humana, visión por computadora y contratos inteligentes en Soroban.",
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

export const workIntro =
  "Desde automatizaciones con IA hasta análisis de fútbol con visión por computadora y contratos inteligentes en Stellar. Proyectos personales, hackathons y un producto propio en camino.";

export const zyphen = {
  name: "Zyphen",
  tagline: "Automatizaciones con IA: cuentas qué necesitas y Zyphen arma el workflow.",
  cover: { src: "/zyphen/chat.png", w: 1920, h: 1200 },
  mobile: { src: "/zyphen/movil-chat.png", w: 585, h: 1266 },
};

export type Category = "Web" | "Blockchain" | "IA";
export const categories: Category[] = ["Web", "Blockchain", "IA"];

export type Shot = { src: string; label: string; w: number; h: number };

export type Project = {
  id: string;
  name: string;
  kind: string;
  categories: Category[];
  description: string;
  tech: string[];
  image: { src: string; w: number; h: number; scroll?: boolean };
  wide?: boolean;
  shots?: Shot[];
  link?: string;
  repo?: string;
  status?: string;
  award?: string;
  note?: string;
};

export const projects: Project[] = [
  {
    id: "zyphen",
    name: "Zyphen",
    kind: "Producto propio · en desarrollo",
    categories: ["IA", "Web"],
    description:
      "Una plataforma para que negocios automaticen tareas hablando en lenguaje natural. La IA arma el flujo, conecta apps como WhatsApp, Gmail, HubSpot y Slack, y siempre pide aprobación antes de enviar mensajes o cambiar datos. La construyo junto a un grupo de amigos; yo me encargo del frontend.",
    tech: ["Next.js", "React", "TypeScript", "TanStack Query", "Motion", "Node.js"],
    image: { src: "/zyphen/landing.png", w: 2880, h: 9590, scroll: true },
    wide: true,
    shots: [
      { src: "/zyphen/landing.png", label: "Landing", w: 2880, h: 9590 },
      { src: "/zyphen/inicio.png", label: "Nueva automatización", w: 1920, h: 1200 },
      { src: "/zyphen/aprobacion.png", label: "Aprobación", w: 1440, h: 900 },
      { src: "/zyphen/chat.png", label: "Agente trabajando", w: 1920, h: 1200 },
      { src: "/zyphen/apps.png", label: "Apps", w: 2160, h: 1350 },
      { src: "/zyphen/dashboard.png", label: "Inicio", w: 2160, h: 1980 },
    ],
    status: "En desarrollo · lanzamiento en 2027",
    note: "Capturas de la demo con datos de ejemplo.",
  },
  {
    id: "velar",
    name: "Velar",
    kind: "Blockchain · Stellar",
    categories: ["Blockchain", "Web"],
    description:
      "Infraestructura para el traspaso digital de bonos de partidos políticos, con trazabilidad y auditoría en tiempo real para el TSE, partidos y ciudadanos. Ganó el primer lugar del Morpho Studio Bootcamp.",
    tech: ["Next.js", "Stellar", "TypeScript"],
    image: { src: "/projects/velar.png", w: 1440, h: 900 },
    shots: [
      { src: "/projects/velar.png", label: "Landing", w: 1440, h: 900 },
      { src: "/projects/velar-morpho.png", label: "1er lugar · Morpho Studio", w: 1179, h: 625 },
    ],
    award: "1er lugar · Morpho Studio",
    link: "https://velar-web.vercel.app/",
  },
  {
    id: "drivxis",
    name: "DRIVXIS",
    kind: "IA · Visión por computadora",
    categories: ["IA", "Web"],
    description:
      "Plataforma de análisis de partidos de fútbol: subes el video y genera analítica táctica y física con modelos de detección (YOLO), seguimiento de jugadores y balón, métricas y reportes en PDF.",
    tech: ["Next.js", "TypeScript", "Python", "YOLO", "PostgreSQL", "Prisma"],
    image: { src: "/projects/drivxis.png", w: 1440, h: 900 },
    link: "https://drivxis.vercel.app",
    repo: "https://github.com/ceshez/DRIVXIS-Plataforma-de-analisis-de-futbol",
  },
  {
    id: "genio",
    name: "GENIO",
    kind: "ExpoGenio 2025 · No-code",
    categories: ["Web"],
    description:
      "Creador de sitios web drag & drop para emprendedores y pymes de Costa Rica: agregas secciones, cambias colores y publicas sin programar.",
    tech: ["Next.js", "React", "Prisma", "Puck"],
    image: { src: "/projects/genio.png", w: 1440, h: 900 },
    link: "https://genio-flame.vercel.app",
    repo: "https://github.com/ceshez/ExpoGenio2025",
  },
  {
    id: "la-vaca",
    name: "La Vaca",
    kind: "Pura Vida Bootcamp · Stellar",
    categories: ["Blockchain", "Web"],
    description:
      "Crowdfunding todo o nada en Stellar con una vaquita en pixel art: el dinero queda en un contrato y solo puede ir a donde el grupo acordó; si no se llega a la meta, cada quien recupera lo suyo.",
    tech: ["Rust", "Soroban", "TypeScript", "USDC"],
    image: { src: "/projects/la-vaca.png", w: 1440, h: 900 },
    link: "https://ceshez.github.io/la-vaca/",
    repo: "https://github.com/ceshez/la-vaca",
  },
];

export type TimelineItem = {
  title: string;
  place: string;
  date: string;
  text: string;
  tags: string[];
  highlight?: boolean;
  image?: { src: string; w: number; h: number; alt: string };
};

export const timeline: TimelineItem[] = [
  {
    title: "Desarrollador Frontend",
    place: "Zyphen",
    date: "2026 — Presente",
    text: "Proyecto propio que construyo junto a un grupo de amigos: una plataforma de automatización con IA para negocios que saldrá al mercado en 2027.",
    tags: ["Next.js", "TypeScript", "IA"],
  },
  {
    title: "Programa RPM",
    place: "TechSchoolers · Amazon",
    date: "Oct — Dic 2026",
    text: "Participé en el programa RPM de TechSchoolers en Amazon.",
    tags: ["Programa", "Amazon"],
  },
  {
    title: "Técnico en Desarrollo Web",
    place: "Colegio Técnico Don Bosco",
    date: "Dic 2026",
    text: "Me gradué como técnico en desarrollo web: programación, bases de datos, diseño de interfaces y proyectos reales.",
    tags: ["Educación"],
  },
  {
    title: "1er lugar",
    place: "Morpho Studio Bootcamp",
    date: "2026",
    text: "Con Velar ganamos el primer lugar del bootcamp: trazabilidad en blockchain para la emisión de bonos de partidos políticos.",
    tags: ["Stellar", "Velar"],
    highlight: true,
    image: { src: "/projects/velar-morpho.png", w: 1179, h: 625, alt: "Podio de ganadores de Morpho Studio con Velar en primer lugar" },
  },
  {
    title: "Hackathons & bootcamps",
    place: "Ecosistema Stellar",
    date: "2026",
    text: "Durante todo 2026 participé en varias hackathons y bootcamps construyendo productos en equipo y en poco tiempo, como La Vaca y Velar.",
    tags: ["Web3", "Trabajo en equipo"],
  },
  {
    title: "GENIO",
    place: "ExpoGenio 2025",
    date: "2025",
    text: "Creé GENIO, un constructor visual de sitios web para pymes de Costa Rica, y lo presenté en ExpoGenio 2025.",
    tags: ["Next.js", "No-code"],
  },
];
