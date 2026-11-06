// Todo el contenido del portafolio vive aquí.

export type ArtKey =
  | "bitcoin" | "grover" | "trophy" | "laptop" | "beach"
  | "eye" | "pulse" | "cube" | "brain" | "bolt" | "scissors"
  | "leaf" | "gamepad" | "compass" | "diamond" | "chart" | "chat";

/* ---------- Sitio ---------- */
export const stack = ["JS/TS", "React", "Next.js", "Node"];

export const site = {
  name: "Salome Arboleda",
  description:
    "Software developer en Urpe AI Lab, en Medellín. Web, IA, ciberseguridad y computación cuántica.",
  year: "MMXXVI",
  city: "Medellín",
};

export const links = {
  github: "https://github.com/DvvSalome",
  instagram: "https://www.instagram.com/dvvsalom3/",
  linkedin: "https://www.linkedin.com/in/salome-arboleda-39b745252",
};

const gh = (repo: string) => `https://github.com/DvvSalome/${repo}`;

export const menuLinks = [
  { href: "/", label: "Inicio", hint: "Volver al principio." },
  { href: "/sobre-mi", label: "Sobre mí", hint: "Quién soy y qué me mueve." },
  { href: "/proyectos", label: "Proyectos", hint: "Lo que he construido." },
  { href: "/trayectoria", label: "Trayectoria", hint: "Trabajo, aprendizaje y logros." },
  { href: "/contacto", label: "Contacto", hint: "Hablemos." },
] as const;

/* ---------- Proyectos ---------- */
export type Category = "web" | "ia" | "cuantica" | "hackaton";

/** Cómo se agrupan en /proyectos. */
export type Group = "cliente" | "hackaton" | "personal";

export const groups: { id: Group; title: string; sub: string }[] = [
  { id: "cliente", title: "Sitios para clientes", sub: "Negocios reales, en producción. Casi todos con FourG Solutions." },
  { id: "hackaton", title: "Hackatons", sub: "Hechos en 24 a 48 horas, con equipo." },
  { id: "personal", title: "Experimentos y código abierto", sub: "Cosas que hago para aprender cómo funcionan por dentro." },
];

export type Status = "produccion" | "hackaton" | "experimento";

export const statusLabel: Record<Status, string> = {
  produccion: "En producción",
  hackaton: "Hackaton",
  experimento: "Experimento",
};

export type Project = {
  /** También es la URL del caso: /proyectos/<id> */
  id: string;
  art: ArtKey;
  /** Captura en /public (ej. "/proyectos/mi-app.webp"). Si no hay, se usa la ilustración. */
  image?: string;
  title: string;
  /** Una o dos frases: qué es y para quién. */
  description: string;
  /** Lo que hace, sacado del repo. */
  highlights: string[];
  tags: string[];
  category: Category;
  group: Group;
  status?: Status;
  /** Premio o reconocimiento, si lo hubo. */
  award?: string;
  /** Dónde nació (hackaton, cliente…). */
  context?: string;
  year: string;
  /** Los destacados salen arriba en /proyectos y en el inicio. */
  featured?: boolean;
  accent: "violet" | "rose" | "pink";
  /** demo = sitio en vivo; code = repositorio. */
  links: { demo?: string; code?: string };
};

const FOURG = "Con FourG Solutions";

export const projects: Project[] = [
  /* ----- Destacados ----- */
  {
    id: "certitradicion",
    image: "/proyectos/certitradicion.webp",
    art: "diamond",
    title: "Certitradición",
    description:
      "Plataforma para comprar el Certificado de Tradición y Libertad en línea: pagas, un robot lo saca del portal oficial y te llega al correo en minutos.",
    highlights: [
      "Robot en Node que genera el certificado en el portal de la Superintendencia de Notariado con un navegador remoto, descarga el PDF y lo envía.",
      "Valida la matrícula antes de cobrar y recibe el pago con Wompi.",
      "Tres planes, seguimiento del pedido, panel de administración y CRM.",
      "Guías y páginas pensadas para SEO sobre cómo leer el certificado.",
    ],
    tags: ["Next.js 16", "Node", "Browserless", "Wompi", "Docker"],
    category: "web",
    group: "cliente",
    status: "produccion",
    context: FOURG,
    year: "2026",
    featured: true,
    accent: "violet",
    links: { demo: "https://certitradicion.com", code: gh("certificados-tradicion-web") },
  },
  {
    id: "fourg-inmersivo",
    image: "/proyectos/fourg-inmersivo.webp",
    art: "diamond",
    title: "FourG Solutions inmersivo",
    description: "El sitio de FourG Solutions convertido en una experiencia por escenas, con estética Art Déco negra y dorada.",
    highlights: [
      "Entrada cinematográfica con audio y un personaje guía, Voltio.",
      "Capítulos de servicios, método y contacto, con una galería horizontal de diez sitios reales de la agencia.",
      "Escena de portafolio armada con cinco videos generados con IA (Vertex) y animaciones que siguen el puntero.",
    ],
    tags: ["Next.js", "React", "CSS", "Video con IA", "Animación"],
    category: "web",
    group: "cliente",
    status: "produccion",
    context: FOURG,
    year: "2026",
    featured: true,
    accent: "rose",
    links: { demo: "https://fourgsolutions-immersive-site-iota.vercel.app", code: gh("fourgsolutions-immersive-site") },
  },
  {
    id: "pokeworld-flight",
    image: "/proyectos/pokeworld-flight.webp",
    art: "cube",
    title: "Pokéworld Flight",
    description:
      "Landing de vuelo 3D: el scroll mueve una cámara real por un mundo hecho en código, sin videos ni imágenes.",
    highlights: [
      "La cámara recorre una spline (CatmullRom) y el scroll solo controla el tiempo, con suavizado.",
      "Toda la geometría se genera en código: Poké Ball, islas low-poly y anillos luminosos.",
      "Textos por escena que aparecen según el avance y barra de progreso lateral.",
      "Respeta prefers-reduced-motion. Es la base de mi librería de efectos web.",
    ],
    tags: ["Three.js", "WebGL", "JavaScript", "Scroll 3D"],
    category: "web",
    group: "personal",
    status: "experimento",
    year: "2026",
    featured: true,
    accent: "pink",
    links: { demo: "https://pokeworld-flight.vercel.app" },
  },
  {
    id: "tecnologia-r",
    art: "laptop",
    title: "Tecnología R",
    description: "Tienda en línea de una tienda de tecnología gamer en Medellín: catálogo, búsqueda y ficha de cada producto.",
    highlights: [
      "Catálogo por categorías (gaming, audio, tecnología) con buscador y detalle de producto.",
      "Productos en Supabase y un flujo para cargarlos desde Excel: un script en Python procesa las imágenes y otro los sube.",
      "Mapa de la tienda con Leaflet, modo oscuro y animaciones al hacer scroll.",
    ],
    tags: ["React", "Vite", "TypeScript", "Tailwind", "Supabase", "Leaflet"],
    category: "web",
    group: "cliente",
    status: "produccion",
    context: "Proyecto para cliente",
    year: "2026",
    featured: true,
    accent: "violet",
    links: { demo: "https://tecnologia-r.vercel.app", code: gh("Tecnologia-R") },
  },
  {
    id: "pokemonad",
    image: "/proyectos/pokemonad.webp",
    art: "gamepad",
    title: "PokeMonad",
    description:
      "Mundo 3D para aprender blockchain jugando: recorres el mapa, capturas profesores y solo así te explican Monad, en un aula.",
    highlights: [
      "Mundo 3D con React Three Fiber, física con Rapier y estado con Zustand.",
      "Smart contracts en Monad testnet: matrícula, intentos e insignias soulbound para los jefes del Coliseo.",
      "El Coliseo Trueno cierra cada lección con un duelo y una insignia.",
      "Modo demostración si no hay contrato configurado.",
    ],
    tags: ["React Three Fiber", "Three.js", "Solidity", "Monad", "viem", "Supabase"],
    category: "hackaton",
    group: "hackaton",
    status: "hackaton",
    award: "2.º puesto · Monad Blitz",
    context: "Hackaton Monad Blitz, 17 de octubre de 2026",
    year: "2026",
    featured: true,
    accent: "rose",
    links: { code: gh("pokemonad") },
  },
  {
    id: "laboratorio-grover",
    image: "/proyectos/laboratorio-grover.webp",
    art: "grover",
    title: "Laboratorio Grover",
    description:
      "Web para celular que funciona como una vista en vivo del IBM Quantum Composer para entender el algoritmo de Grover paso a paso.",
    highlights: [
      "Circuitos de 2 o 3 qubits y Grover con 1 a 3 iteraciones.",
      "Q-sphere, esfera de Bloch, disco de fase, statevector y medición con ruido.",
      "Recorrido guiado: Inicio, Superposición, Oráculo, Difusión y Medir.",
      "Un solo index.html, sin dependencias ni build. Lo usé en mi charla de computación cuántica.",
    ],
    tags: ["JavaScript", "Computación cuántica", "IBM Quantum", "HTML/CSS"],
    category: "cuantica",
    group: "personal",
    status: "experimento",
    year: "2026",
    featured: true,
    accent: "pink",
    links: { code: gh("laboratorio-grover") },
  },

  /* ----- Clientes ----- */
  {
    id: "gestiones-electricas",
    image: "/proyectos/gestiones-electricas.webp",
    art: "bolt",
    title: "Gestiones Eléctricas",
    description: "Sitio de una firma de ingeniería eléctrica con sedes en Barranquilla, Medellín y Bogotá.",
    highlights: [
      "Sitio estático con scroll 3D hecho con Three.js y GSAP, sin build.",
      "Blog técnico, brochure y páginas de servicios: solar, eficiencia, transmisión y alta tensión.",
      "Preparado para buscadores y para IA: sitemap, llms.txt y auditoría GEO.",
    ],
    tags: ["HTML/CSS", "JavaScript", "Three.js", "GSAP", "SEO"],
    category: "web",
    group: "cliente",
    status: "produccion",
    context: FOURG,
    year: "2026",
    accent: "violet",
    links: { demo: "https://gestioneselectricas.com", code: gh("gestiones-electricas") },
  },
  {
    id: "actas-gestiones-electricas",
    image: "/proyectos/actas-gestiones-electricas.webp",
    art: "bolt",
    title: "Actas técnicas",
    description:
      "Formulario digital de actas técnicas y panel de trazabilidad para Gestiones Eléctricas. Los técnicos lo llenan en campo desde el celular.",
    highlights: [
      "Formulario mobile-first con GPS y minimapa, firma, checklist, fotos y PDF generado en el navegador.",
      "Panel administrativo con login, historial, descarga de actas y gestión de usuarios.",
      "Funciones serverless en Vercel con Vercel Blob, y una evolución con Express + Postgres para VPS.",
    ],
    tags: ["JavaScript", "Vercel Functions", "Vercel Blob", "Express", "Postgres"],
    category: "web",
    group: "cliente",
    status: "produccion",
    context: FOURG,
    year: "2026",
    accent: "violet",
    links: { demo: "https://actas.gestioneselectricas.com", code: gh("gestiones-electricas-actas") },
  },
  {
    id: "innova-social",
    image: "/proyectos/innova-social.webp",
    art: "leaf",
    title: "Innova Social 5.0",
    description:
      "Sitio y postulación de la convocatoria de Triple A e Inngenios para emprendimientos con impacto socioambiental en el Atlántico.",
    highlights: [
      "Formulario de postulación que guarda todo en Supabase, con correos automáticos.",
      "Panel para editar fotos, momentos, etapas y resultados sin tocar código.",
      "Casos reales, cursos y analítica propia sin cookies.",
    ],
    tags: ["HTML/CSS", "JavaScript", "Supabase", "Vercel Functions"],
    category: "web",
    group: "cliente",
    status: "produccion",
    context: "Proyecto para cliente",
    year: "2026",
    accent: "rose",
    links: { demo: "https://convocatoria.innovasocial.co", code: gh("innova") },
  },
  {
    id: "indubienes",
    image: "/proyectos/indubienes.webp",
    art: "compass",
    title: "Indubienes",
    description: "Sitio de una inmobiliaria en Medellín para buscar propiedades en venta y arriendo.",
    highlights: [
      "Buscador con filtros y ficha de cada propiedad con galería.",
      "Propiedades leídas en vivo desde la API de WASI, el CRM inmobiliario del cliente.",
      "Blog, contacto y páginas legales de tratamiento de datos.",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind", "API WASI"],
    category: "web",
    group: "cliente",
    status: "produccion",
    context: FOURG,
    year: "2026",
    accent: "violet",
    links: { demo: "https://indubienes.com", code: gh("indubienes-site") },
  },
  {
    id: "adios-vellos",
    image: "/proyectos/adios-vellos.webp",
    art: "diamond",
    title: "Adiós Vellos",
    description: "Sitio de un centro de depilación láser con sedes en Cúcuta, Ibagué y Barranquilla.",
    highlights: [
      "Una página por sede, con su información y agendamiento por WhatsApp.",
      "Animaciones con GSAP y Motion.",
      "SEO local: checklist y auditoría GEO para aparecer en búsquedas por ciudad.",
    ],
    tags: ["Next.js", "GSAP", "Motion", "SEO local"],
    category: "web",
    group: "cliente",
    status: "produccion",
    context: FOURG,
    year: "2026",
    accent: "pink",
    links: { demo: "https://adiosvellos-web-beta.vercel.app", code: gh("adiosvellos-web") },
  },
  {
    id: "barbas-y-bigotes",
    image: "/proyectos/barbas-y-bigotes.webp",
    art: "scissors",
    title: "Barbas & Bigotes",
    description: "Sitio público y panel de gestión para una barbería en Barranquilla.",
    highlights: [
      "Next.js 16 con App Router y React 19.",
      "Supabase con Postgres, autenticación y Row Level Security.",
      "Animaciones con GSAP y Motion, escena 3D con React Three Fiber y notificaciones push.",
    ],
    tags: ["Next.js 16", "Supabase", "GSAP", "Three.js", "PWA"],
    category: "web",
    group: "cliente",
    status: "produccion",
    context: FOURG,
    year: "2026",
    accent: "pink",
    links: { demo: "https://barbasybigotes.com", code: gh("barbas-y-bigotes") },
  },

  /* ----- Hackatons ----- */
  {
    id: "vitalis",
    art: "pulse",
    title: "Vitalis",
    description:
      "Asistente de triaje médico con IA: describes tus síntomas en lenguaje natural y recibes un reporte orientativo estructurado.",
    highlights: [
      "Reporte con posibles causas ordenadas por probabilidad, nivel de urgencia, recomendaciones, señales de alarma y preguntas para llevar a la consulta.",
      "Alerta de emergencia inmediata: detecta señales de alarma en el navegador mientras la persona escribe, sin esperar a la IA.",
      "Salida estructurada con json_schema y validación con Zod de la entrada y de la respuesta del modelo.",
      "Disclaimer obligatorio: no es un diagnóstico médico.",
    ],
    tags: ["Next.js 16", "React 19", "TypeScript", "OpenAI", "Zod", "Tailwind v4"],
    category: "ia",
    group: "hackaton",
    status: "hackaton",
    award: "Ganadora · Techcaribe Show 2026",
    context: "Competencia en vivo con el equipo de Cooweb",
    year: "2026",
    accent: "violet",
    links: { code: "https://github.com/Cooweb-co/dvvsalome-battletechcaribe3" },
  },
  {
    id: "kairos",
    image: "/proyectos/kairos.webp",
    art: "brain",
    title: "Kairós",
    description: "Copiloto de bienestar digital que combina varios modelos de IA, visión por computador y una extensión de Chrome.",
    highlights: [
      "6 consultores LLM especializados con LangChain: ánimo, sueño, foco, energía, pantalla y rachas.",
      "Visión por computador con YOLOv8 y MediaPipe para postura, somnolencia y distracciones.",
      "Extensión de Chrome que mide apps y tiempo de navegación.",
      "Modelo de ML (Gradient Boosting) que predice el riesgo de bienestar, y un orquestador que lo junta todo.",
    ],
    tags: ["Python", "LangChain", "YOLOv8", "MediaPipe", "scikit-learn", "Chrome Extension"],
    category: "hackaton",
    group: "hackaton",
    status: "hackaton",
    context: "Build with AI · Barranquilla",
    year: "2026",
    accent: "violet",
    links: { code: gh("hackaton-barranquia") },
  },
  {
    id: "agentstudio-actions",
    art: "chat",
    title: "AgentStudio Actions",
    description: "Librería de componentes que un agente de IA renderiza para ejecutar acciones reales dentro del chat.",
    highlights: [
      "Tarjetas de acción y confirmación: rollback de despliegues y escalamiento de incidentes.",
      "MCPComposer: descubre herramientas MCP y arma flujos con varias de ellas.",
      "Constructor de flujos de automatización paso a paso.",
    ],
    tags: ["React", "TypeScript", "Generative UI", "MCP"],
    category: "hackaton",
    group: "hackaton",
    status: "hackaton",
    context: "Generative UI Hackathon · mayo 2026",
    year: "2026",
    accent: "pink",
    links: { code: gh("agentstudio-actions") },
  },

  /* ----- Experimentos ----- */
  {
    id: "quark-tasks",
    image: "/proyectos/quark-tasks.webp",
    art: "chart",
    title: "Quark Tasking",
    description: "App de productividad con un copiloto de IA que se adapta a tu energía y te avisa antes del burnout.",
    highlights: [
      "Copiloto que analiza tus patrones y sugiere cuándo hacer cada tarea.",
      "Dashboard con tareas completadas, horas de foco, rendimiento y rachas.",
      "SPA en React con Radix UI, Recharts y Framer Motion.",
    ],
    tags: ["React", "Radix UI", "Recharts", "Framer Motion"],
    category: "ia",
    group: "personal",
    status: "experimento",
    year: "2026",
    accent: "violet",
    links: { code: gh("quarkTasks") },
  },
  {
    id: "argos",
    art: "eye",
    title: "ARGOS",
    description: "Detector de microsueños para conductores con la cámara web, en tiempo real.",
    highlights: [
      "EAR (Eye Aspect Ratio) para detectar ojos cerrados por 2 segundos o más.",
      "Calibración dinámica: los primeros 10 segundos mide tus ojos y ajusta el umbral.",
      "PERCLOS, detección de bostezos (MAR) y cabeceo con estimación de pose 3D.",
      "Alarma sonora cuando detecta somnolencia.",
    ],
    tags: ["Python", "OpenCV", "MediaPipe", "Visión por computador"],
    category: "ia",
    group: "personal",
    status: "experimento",
    year: "2026",
    accent: "rose",
    links: { code: gh("ARGOS") },
  },
  {
    id: "alyra",
    image: "/proyectos/alyra.webp",
    art: "leaf",
    title: "Alyra",
    description: "Blog comunitario sobre reciclaje con Guardianes de Colombia, un juego educativo sobre nuestros ecosistemas.",
    highlights: [
      "6 regiones de Colombia y 19 especies con datos curiosos reales.",
      "8 minijuegos distintos: atrapar, emparejar, secuencias, reflejos, ritmo y más.",
      "La salud de cada especie sube solo si ganas los minijuegos.",
    ],
    tags: ["JavaScript", "HTML/CSS", "PHP", "MySQL"],
    category: "web",
    group: "personal",
    year: "2026",
    accent: "rose",
    links: { code: gh("alyra") },
  },
  {
    id: "taller-de-los-suenos",
    art: "compass",
    title: "El Taller de los Sueños",
    description: "Sistema de orientación personal e inteligencia cívica para jóvenes en Medellín.",
    highlights: [
      "Instrumento de 5 bloques y 20 preguntas.",
      "Dos dashboards: uno personal y privado, y otro colectivo y anónimo.",
      "Los participantes entran con un código de equipo, sin crear cuenta.",
    ],
    tags: ["Next.js", "Supabase", "Postgres", "Vercel"],
    category: "web",
    group: "personal",
    year: "2026",
    accent: "violet",
    links: { code: gh("tallersue-os") },
  },
  {
    id: "cowork-avatars",
    art: "cube",
    title: "Cowork Avatars",
    description: "Generador de avatares 3D estilo chibi para un cowork virtual.",
    highlights: [
      "La IA genera cuatro vistas del personaje con Gemini 2.5 Flash Image.",
      "Meshy convierte las vistas en un modelo 3D con rigging y animaciones (GLB).",
      "Visor 3D que espera el modelo y lo muestra cuando está listo.",
    ],
    tags: ["React", "Vite", "TypeScript", "Gemini", "Meshy", "Supabase"],
    category: "ia",
    group: "personal",
    status: "experimento",
    year: "2026",
    accent: "pink",
    links: { code: gh("AvataresImagen") },
  },
];

export const projectsIntro = {
  id: "proyectos",
  badge: "Demo en vivo o código en GitHub",
  sub: "Sitios para clientes, hackatons y experimentos. Cada uno tiene su demo o su repositorio.",
};

export const stats = [
  { value: String(projects.length), label: "proyectos" },
  { value: String(projects.filter((p) => p.status === "produccion").length), label: "en producción" },
  { value: String(projects.filter((p) => p.award).length), label: "con premio" },
];

/* ---------- Sobre mí ---------- */
export const about = {
  title: "Curiosa desde siempre.",
  paragraphs: [
    "Soy developer en Urpe AI Lab, en Medellín. Hago frontend, APIs y productos con IA.",
    "Por fuera del trabajo estudio ciberseguridad y computación cuántica, y me meto a cuanta hackaton puedo.",
  ],
  offline: "Fuera del computador: parches con mis amigos, cine y hacer reír a la gente.",
};

/** Charlas: solo el texto y el link a la última. */
export const talks = {
  text: "También doy charlas. He hablado de computación cuántica: cómo corrí Grover en un computador de IBM y qué tiene que ver Bitcoin con todo eso.",
  // Cambia este link cuando tengas el video o el post de tu charla más reciente.
  last: { label: "Ver la última", href: "https://www.instagram.com/p/DeAhS9-FcK5/" },
};

export const traits = [
  { icon: "search", title: "Curiosa", text: "Si funciona, quiero saber por qué. Si no funciona, también." },
  { icon: "flag", title: "Terca con los retos", text: "Si me dicen que está difícil, ya me convencieron." },
  { icon: "spark", title: "Todo terreno", text: "Web, IA, seguridad, qubits. Me meto en todo." },
  { icon: "mic", title: "Explico fácil", text: "Si no lo puedo explicar sencillo, es que todavía no lo entendí." },
] as const;

export const interests = [
  { icon: "quantum", title: "Computación cuántica", text: "Corrí Grover en un computador cuántico de IBM. Todavía no lo supero." },
  { icon: "shield", title: "Ciberseguridad", text: "Aprendo cómo se rompen las cosas para que no se rompan." },
  { icon: "spark", title: "IA", text: "Mi día a día en Urpe AI Lab." },
  { icon: "code", title: "Web", text: "Lo de siempre: TypeScript, React, Next.js y Node." },
] as const;

/** Herramientas que uso, sacadas de mis proyectos. */
export const toolbox = [
  { group: "Frontend", items: ["TypeScript", "React", "Next.js", "Tailwind", "GSAP", "Three.js"] },
  { group: "Backend y datos", items: ["Node.js", "Express", "Supabase", "Postgres", "Python"] },
  { group: "IA", items: ["OpenAI", "Gemini", "LangChain", "YOLOv8", "MediaPipe"] },
  { group: "Cuántica y web3", items: ["IBM Quantum", "Qiskit", "Solidity", "Monad"] },
  { group: "Herramientas", items: ["Git", "GitHub", "Vercel", "Chrome Extensions"] },
];

export const funFacts = [
  "Empecé a programar haciendo animaciones en Roblox para YouTube.",
  "Mi primer vuelo fue para ir a una hackaton.",
  "En el viaje a Techcaribe corrí mis primeros 5K. No sé cómo.",
  "Gané y perdí una hackaton al mismo tiempo. Larga historia.",
];

/* ---------- Trayectoria ---------- */
export const career: {
  intro: string;
  jobs: { period: string; role: string; org: string; text: string; skills: string[] }[];
  learning: { title: string; text: string }[];
  awards: { title: string; text: string; href?: string }[];
} = {
  intro: "Dónde trabajo, qué estoy aprendiendo y un par de premios.",
  jobs: [
    {
      period: "Hoy",
      role: "Software Developer",
      org: "Urpe AI Lab",
      text: "Construyo productos con IA de punta a punta: interfaces, APIs y despliegue.",
      skills: ["TypeScript", "React", "Next.js", "Node.js", "IA"],
    },
  ],
  learning: [
    { title: "Ciberseguridad", text: "Cómo se rompen los sistemas para poder protegerlos." },
    { title: "Computación cuántica", text: "Algoritmos cuánticos y su impacto en la criptografía." },
  ],
  awards: [
    {
      title: "Ganadora en Techcaribe Show 2026",
      text: "Competencia en vivo con el equipo de Cooweb.",
      href: "https://www.instagram.com/p/DcHyJ4xjJ84/",
    },
    {
      title: "2.º puesto en Monad Blitz",
      text: "Con PokeMonad, un mundo 3D para aprender blockchain jugando.",
      href: gh("pokemonad"),
    },
  ],
};

/* ---------- Contacto ---------- */
export const contact = {
  title: "Hablemos.",
  lede: "¿Un proyecto, una charla o una idea rara? Escríbeme, que no muerdo.",
  reasons: ["Un proyecto", "Una charla", "Un reto"],
};

/* ---------- Inicio ---------- */
export const techMarquee = [
  "TypeScript", "React", "Next.js", "Node.js", "Python", "Supabase", "Three.js", "LangChain",
  "OpenAI", "Gemini", "IBM Quantum", "Solidity", "Ciberseguridad", "Vercel",
];


/** Hackatons y comunidades donde he estado (texto, no logos). */
export const events = [
  "Build with AI · Barranquilla",
  "Techcaribe Show 2026",
  "Monad Blitz",
  "Generative UI Hackathon",
  "Caribeconf · Cartagena",
  "Urpe AI Lab",
];



/* ---------- Inicio v7 (estructura inspirada en otros portafolios) ---------- */
export const intro = {
  label: "en corto",
  title: "Hago productos web y con IA.",
  text: "Trabajo en Urpe AI Lab. Me muevo entre frontend, APIs e IA, y me meto con ciberseguridad y computación cuántica.",
};

/** Ficha tipo "perfil" (como un archivo JSON). */
export const profileCard: [string, string][] = [
  ["rol", "Software developer"],
  ["empresa", "Urpe AI Lab"],
  ["enfoque", "Web + IA"],
  ["stack", "TypeScript · React · Next.js · Node"],
  ["estudiando", "Ciberseguridad · Cuántica"],
  ["base", "Medellín, Colombia"],
];

export const services = [
  {
    icon: "code",
    title: "Desarrollo web",
    text: "Sitios y apps rápidas, accesibles y bonitas. Del diseño al despliegue.",
    tools: ["Next.js", "React", "TypeScript", "Supabase"],
  },
  {
    icon: "spark",
    title: "Productos con IA",
    text: "Asistentes, flujos con LLMs y visión por computador que resuelven algo concreto.",
    tools: ["OpenAI", "Gemini", "LangChain", "MediaPipe"],
  },
  {
    icon: "quantum",
    title: "Cuántica y seguridad",
    text: "Experimentos, demos y charlas para explicar temas difíciles sin enredar a nadie.",
    tools: ["IBM Quantum", "Qiskit", "Python"],
  },
] as const;

/** Repos que muestro como "hecho en público". */
export const openSource = ["certitradicion", "laboratorio-grover", "argos"];

export const awards = [
  { place: "1.º", title: "Techcaribe Show 2026", text: "Vitalis · con Cooweb", href: "https://www.instagram.com/p/DcHyJ4xjJ84/" },
  { place: "2.º", title: "Monad Blitz", text: "PokeMonad", href: "https://github.com/DvvSalome/pokemonad" },
];
