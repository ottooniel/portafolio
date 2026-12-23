// Textos visibles del sitio. Crece por fase.

export const name = "Ottoniel Menéndez";

export const meta = {
  title: "Ottoniel Menéndez | Full Stack Developer",
  description:
    "Portafolio de Ottoniel Menéndez, Full Stack Developer en Guatemala. Portales web para el sector financiero sobre HubSpot CMS y proyectos propios que conectan agentes de IA con datos de Guatemala.",
};

export const social = {
  github: "https://github.com/ottooniel",
  linkedin: "https://www.linkedin.com/in/ottoniel-menendez",
  email: "ottonielm64@gmail.com",
  radar: "https://radarguatecompras.com",
};

export const socialLinks = [
  { label: "GitHub", href: social.github },
  { label: "LinkedIn", href: social.linkedin },
];

// El destino es el <main> de cada página.
export const skipLink = { label: "Saltar al contenido", href: "#contenido" };

export const brand = {
  mark: "OM.",
  ariaLabel: "OM. Ottoniel Menéndez, ir al inicio",
};

export const navLinks = [
  { id: "proyectos", index: "01", label: "proyectos", href: "/#proyectos" },
  { id: "experiencia", index: "02", label: "experiencia", href: "/#experiencia" },
  { id: "sobre-mi", index: "03", label: "sobre mí", href: "/#sobre-mi" },
  { id: "contacto", index: "04", label: "contacto", href: "/#contacto" },
];

export const palette = {
  openLabel: "Menú ⌘K, abrir paleta de comandos (Ctrl o Cmd + K)",
  closeLabel: "Esc, cerrar paleta",
  close: "Esc",
  menu: "Menú",
  shortcut: "⌘K",
  placeholder: "Buscar sección o acción…",
  groups: {
    go: "Ir a",
    actions: "Acciones",
    links: "Enlaces",
  },
  sections: {
    proyectos: "Proyectos",
    experiencia: "Experiencia",
    "sobre-mi": "Sobre mí",
    contacto: "Contacto",
  },
  hints: {
    proyectos: "01 //",
    experiencia: "02 //",
    "sobre-mi": "03 //",
    contacto: "04 //",
    copyEmail: "ottonielm64@gmail.com",
    github: "github.com/ottooniel",
    linkedin: "linkedin.com/in/ottoniel-menendez",
    radar: "radarguatecompras.com",
  },
  copyEmail: "Copiar correo",
  github: "Abrir GitHub",
  linkedin: "Abrir LinkedIn",
  radar: "Abrir Radar Guatecompras",
  copied: "Correo copiado",
  copyFailed: "No se pudo copiar el correo",
  empty: "Nada coincide con “{búsqueda}”.",
  showAll: "Ver todos los comandos",
  help: {
    move: "↑ ↓ moverse",
    open: "Enter abrir",
    close: "Esc cerrar",
  },
};

// Las partes con `em` van en color `text` dentro de la frase.
export type RichText = (string | { em: string })[];

export const hero = {
  firstName: "Ottoniel",
  lastName: "Menéndez",
  role: "Full Stack Developer",
  phrase: [
    "Construyo portales web para el ",
    { em: "sector financiero" },
    " sobre HubSpot CMS. En mis proyectos propios conecto ",
    { em: "agentes de IA" },
    " con datos de Guatemala.",
  ] satisfies RichText,
  primary: { label: "Ver proyectos", href: "/#proyectos" },
  secondary: { label: "Contactar", href: "/#contacto" },
  location: "Guatemala",
};

export const about = {
  title: "Sobre mí",
  photoAlt: "Retrato de Ottoniel Menéndez",
  photoCaption: "Full Stack",
  location: ["Guatemala", "UTC-6"],
  lead: "Soy desarrollador full stack en Guatemala. En NIU Solutions construyo portales para el sector financiero sobre HubSpot CMS.",
  text: "En mis proyectos propios conecto agentes de IA con datos públicos del país: el tipo de cambio del Banco de Guatemala con banguat-mcp y las compras del Estado con Radar Guatecompras.",
  // Cada afirmación enlaza a su prueba.
  process: {
    label: "Cómo trabajo",
    links: [
      {
        label: "Diseño antes de código",
        href: "https://github.com/ottooniel/portafolio/tree/main/docs",
      },
      {
        label: "PRs cortos",
        href: "https://github.com/ottooniel/portafolio/pulls?q=is%3Apr+is%3Amerged",
      },
      {
        label: "CI en GitHub Actions (lint, typecheck, build, Lighthouse)",
        href: "https://github.com/ottooniel/portafolio/actions/workflows/ci.yml",
      },
    ],
  },
};

export const experience = {
  title: "Experiencia",
  job: {
    dates: "dic. 2024 – actualidad",
    mode: "Híbrido",
    role: "Ingeniero de software",
    company: "NIU Solutions",
    text: "Desarrollo de portales web para el sector financiero sobre HubSpot CMS (HubL, JavaScript, funciones serverless y HubDB).",
    chipsLabel: "Tecnologías en NIU Solutions",
    chips: ["HubSpot CMS", "HubL", "JavaScript", "Serverless", "HubDB"],
  },
  education: {
    label: "Formación",
    status: "En curso",
    degree: "Ingeniería en Sistemas de Información y Ciencias de la Computación",
    school: "Universidad Mariano Gálvez de Guatemala",
  },
  certifications: {
    label: "Certificaciones",
    linkLabel: "Ver credencial",
    // Sin `url` no hay credencial pública: la tarjeta va sin enlace.
    items: [
      {
        name: "Middle Developer Front End JavaScript - React",
        issuer: "ADA School",
        url: "https://innova.learn.ada-school.org/certifications/682beee15399469ed776b1b1",
      },
      { name: "Registered Scrum Basics", issuer: "Scrum Inc." },
      {
        name: "Desarrollo de software con Claude Code",
        issuer: "DataCamp",
        url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/1fffbd277d68e277f0eb9a760f487241b6fa2984",
      },
      {
        name: "Software Development with Cursor",
        issuer: "DataCamp",
        url: "https://www.datacamp.com/completed/statement-of-accomplishment/course/14f5c07fa48141b6cc8fdf45686c1dd4b2bf226a",
      },
    ] satisfies { name: string; issuer: string; url?: string }[],
  },
};

export const stack = {
  title: "Stack",
  rows: [
    { label: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HubL"] },
    { label: "Backend", items: ["Node.js", "Funciones serverless"] },
    { label: "Datos", items: ["MongoDB", "MySQL", "HubDB"] },
    { label: "CMS", items: ["HubSpot CMS"] },
    { label: "Herramientas", items: ["Git", "GitHub", "GitHub Actions", "APIs de Google"] },
  ],
};

export const contact = {
  title: "Contacto",
  text: "Para una oportunidad de trabajo o un proyecto, escríbeme con el formulario o al correo.",
  form: {
    name: "Nombre",
    email: "Correo",
    message: "Mensaje",
    submit: "Enviar mensaje",
    sending: "Enviando",
    retry: "Reintentar",
    sent: { label: "Mensaje enviado", text: "¡Gracias! Recibí tu mensaje y te responderé pronto." },
    // El correo va entre las dos partes, como enlace.
    error: {
      label: "No se envió",
      text: ["No se pudo enviar. Inténtalo de nuevo o escríbeme a ", "."] satisfies [string, string],
    },
  },
};

export const footer = { backToTop: "Volver arriba" };

export const notFound = {
  tabTitle: "Página no encontrada | Ottoniel Menéndez",
  number: "404",
  title: "Página no encontrada",
  text: "La página que buscas no existe o cambió de lugar.",
  back: { label: "Volver al inicio", href: "/" },
  links: [
    { label: "Ver proyectos", href: "/#proyectos" },
    { label: "Contactar", href: "/#contacto" },
  ],
};
