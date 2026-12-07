import type { Education, Experience, Project, SkillCategory } from './types';

export const personalInfo = {
  name: 'Leonardo Elías González Rangel',
  role: 'Estudiante de Ingeniería en Computación',
  email: 'leoeligr10@gmail.com',
  phone: '+52 33 2223 5248',
  location: 'Guadalajara, México',
  website: 'https://leonardogonzalezcv.netlify.app/',
  linkedin: 'https://www.linkedin.com/in/leonardo-elias-gonzalez-rangel-442670289/',
  instagram: 'https://www.instagram.com/leoelias.10/',
  github: 'https://github.com/Leoglez10',
  about: 'Soy estudiante de Ingeniería en Computación orientado a la arquitectura de software y al desarrollo full-stack. Tengo experiencia práctica en aplicaciones web y de escritorio, depuración de sistemas, mantenimiento de hardware y automatización de flujos con inteligencia artificial. Busco crear soluciones eficientes, escalables y bien ejecutadas.',
};

export const experiences: Experience[] = [
  {
    id: 2,
    company: 'Nexplea S.A. de C.V.',
    role: 'Desarrollador full-stack independiente',
    location: 'Guadalajara, México',
    period: 'Feb 2026 — presente',
    description: [
      'Sistema de reportes socioeconómicos que redujo en más del 80% el tiempo de elaboración por cliente, para entre 10 y 30 clientes por semana. Antes se hacía a mano en Word y Excel.',
      'Autenticación de usuarios, autoguardado en la nube y generación de documentos PDF.',
      'React y Tailwind CSS en el frontend, Firebase para imágenes y PDF, y despliegue con Docker.',
    ],
  },
  {
    id: 1,
    company: 'Preparatoria 15 · Universidad de Guadalajara',
    role: 'Servicio Social · Desarrollo full-stack y soporte técnico',
    location: 'Guadalajara, México',
    period: 'Mar — Sep 2026',
    description: [
      'Sistema de inventario y préstamo de cómputo hecho desde cero (Tauri + React), usado por más de 100 profesores para gestionar más de 1,000 equipos, con reportes en PDF.',
      'Segunda app de escritorio offline (Tauri, Rust y SQLite) para préstamo de equipo fotográfico y audiovisual, usada por unos 120 alumnos.',
      'Soporte técnico integral: mantenimiento y reparación de equipos e instalación de audio y video.',
    ],
  },
  {
    id: 3,
    company: 'Xignis · Guanajuato Nos Une',
    role: 'Desarrollador frontend',
    location: 'Guanajuato, México',
    period: 'Abr 2026',
    description: [
      'Desarrollo de guanajuatonosune.org para el gobierno de Guanajuato.',
      'Implementación de formularios y base de datos para información ciudadana.',
      'Proyecto publicado y mencionado en un periódico local.',
    ],
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: 'Análisis de Talento Inteligente',
    description: 'Convierte CV complejos en tableros accionables para apoyar procesos de selección basados en evidencia.',
    url: 'https://hr-intellect-cv-analyzer-mvp-250746262358.us-west1.run.app/',
    repo: 'https://github.com/Leoglez10/HR-intellect',
    tags: ['IA', 'Analytics', 'Recruitment', 'Dashboard'],
    image: '/images/projects/talent-analysis-dashboard.png',
    featured: true,
  },
  {
    id: 2,
    title: 'P15 · Control y Préstamo de Equipos',
    description: 'Aplicación de escritorio multiplataforma para administrar inventario y préstamos de equipo informático.',
    url: '#',
    tags: ['Tauri', 'React', 'Vite', 'SQLite'],
  },
  {
    id: 3,
    title: 'Guanajuato Nos Une',
    description: 'Interfaz web y captura de información ciudadana para una iniciativa del gobierno de Guanajuato.',
    url: 'https://guanajuatonosune.org',
    tags: ['Gobierno', 'Formularios', 'Base de datos'],
  },
  {
    id: 4,
    title: 'Generador Socioeconómicos Nexplea',
    description: 'Sistema privado para generar reportes, guardar avances en la nube y administrar archivos del proceso.',
    url: '#',
    tags: ['React', 'Supabase', 'PDF', 'Docker'],
  },
  {
    id: 5,
    title: 'El Impostor',
    description: 'Juego web móvil de estrategia y deducción, desplegado en contenedores sobre Google Cloud Run.',
    url: 'https://el-impostor-839098521388.us-west1.run.app/',
    repo: 'https://github.com/Leoglez10/el-impostor',
    tags: ['Game dev', 'Cloud Run', 'Docker'],
    image: '/images/projects/el-impostor.png',
    featured: true,
  },
  {
    id: 6,
    title: 'Sala de Urgencias',
    description: 'Sistema administrativo full-stack para registrar y dar seguimiento a pacientes con persistencia en MySQL.',
    url: 'https://saladeurgencias.xo.je/',
    tags: ['MySQL', 'Dashboard', 'Full-stack'],
    image: '/images/projects/sala-urgencias.png',
    featured: true,
  },
  {
    id: 7,
    title: 'Festival de Música',
    description: 'Landing page responsiva construida con SASS y un flujo automatizado de assets con Gulp.',
    url: 'https://festivalmusica-leoglez.netlify.app/',
    tags: ['SASS', 'Gulp', 'Responsive'],
    image: '/images/projects/festival-musica.png',
    featured: true,
  },
  {
    id: 8,
    title: 'Freelancer Personal',
    description: 'Primer portafolio profesional desarrollado con HTML y CSS, centrado en estructura y diseño responsivo.',
    url: 'https://leo-freelancer-proyect.netlify.app/',
    tags: ['HTML', 'CSS', 'Responsive'],
    image: '/images/projects/freelancer-personal.png',
  },
  {
    id: 9,
    title: 'Frontend Store',
    description: 'Maquetación responsiva de una tienda virtual con grilla y páginas de detalle de producto.',
    url: 'https://frontendstore-leo.netlify.app/',
    tags: ['E-commerce', 'HTML', 'CSS'],
    image: '/images/projects/frontend-store.png',
  },
  {
    id: 10,
    title: 'Blog de Café',
    description: 'Sitio editorial enfocado en una lectura cómoda y contenido educativo sobre café.',
    url: 'https://blog-de-cafe-leoeli.netlify.app/',
    tags: ['Blog', 'HTML5', 'UI'],
    image: '/images/projects/blog-de-cafe.png',
  },
  {
    id: 11,
    title: 'Calculadora del Amor',
    description: 'Experimento interactivo de manipulación del DOM y lógica de cadenas en JavaScript.',
    url: 'https://calculadora-del-amor.netlify.app/',
    tags: ['JavaScript', 'DOM', 'Lógica'],
    image: '/images/projects/calculadora-amor.png',
  },
  {
    id: 12,
    title: 'Calculadora IMC',
    description: 'Herramienta web con validación de datos y resultados calculados a partir de peso y altura.',
    url: 'https://calculadora-imc-bmi.netlify.app/',
    tags: ['JavaScript', 'Validación', 'Cálculo'],
    image: '/images/projects/calculadora-imc.png',
  },
  {
    id: 13,
    title: 'Tae Foto · Préstamo de Equipo',
    description: 'Aplicación de escritorio offline para gestionar préstamos de equipo fotográfico y audiovisual en la Preparatoria 15.',
    url: '#',
    repo: 'https://github.com/Leoglez10/Tae-Foto-P15',
    tags: ['Escritorio', 'Offline', 'JavaScript'],
  },
  {
    id: 14,
    title: 'Artecnología',
    description: 'Sitio oficial de un estudio de diseño web y SEO en México, construido con React 19, Tailwind y animación con GSAP.',
    url: '#',
    repo: 'https://github.com/Leoglez10/artecnologia',
    tags: ['React', 'Tailwind', 'GSAP', 'SEO'],
  },
  {
    id: 15,
    title: 'Tone · Sitio oficial',
    description: 'Landing narrativa para presentar la obra, la editorial y el universo creativo del autor Ernesto González.',
    url: '#',
    repo: 'https://github.com/Leoglez10/Tone-pagina',
    tags: ['Landing', 'React', 'Narrativa'],
  },
  {
    id: 16,
    title: 'Mujeres Aliadas · Prototipo',
    description: 'Prototipo navegable de rediseño para cliente, con registro y consulta conectados a Frappe v15 y Frappe CRM.',
    url: '#',
    repo: 'https://github.com/Leoglez10/aliadas-demo',
    tags: ['React', 'Frappe', 'Bun', 'Prototipo'],
  },
  {
    id: 17,
    title: 'Árbol Genealógico',
    description: 'Visor y editor interactivo de un árbol familiar sin backend: el estado completo persiste en localStorage.',
    url: '#',
    repo: 'https://github.com/Leoglez10/arbol-genealogico',
    tags: ['React', 'Vite', 'localStorage'],
  },
  {
    id: 18,
    title: 'Moodle2 · Rediseño CUCEI',
    description: 'Ejercicio de rediseño de la interfaz de Moodle para la plataforma del centro universitario.',
    url: '#',
    repo: 'https://github.com/Leoglez10/Moodle2-CUCEI',
    tags: ['Rediseño', 'UI', 'TypeScript'],
  },
  {
    id: 19,
    title: 'Convertidor de Imágenes',
    description: 'Página para convertir imágenes entre los formatos PNG, JPG y WEBP.',
    url: '#',
    repo: 'https://github.com/Leoglez10/convertidor-imagenes-v1',
    tags: ['JavaScript', 'Imágenes', 'Utilidad'],
  },
];

/** Opening lines of the stage that follows the hero, 3D or flat. */
export const stageIntro = [
  { name: 'Soy Leo', text: 'Estudio Ingeniería en Computación en Guadalajara. Abre mi laptop: adentro está lo que he construido.' },
  { name: 'Todas las capas', text: 'He trabajado en interfaz, lógica, datos e infraestructura. Abajo, en Experiencia, cuento dónde.' },
];

/** The newest projects: in the stage after the hero, or as panels in #work. */
export const latestProjects: Project[] = [
  {
    id: 11,
    title: 'Finanzas',
    description: 'La hice para manejar mi dinero de una forma fácil, sin Excel: todo más visual, con avisos y con mejores maneras de registrar cada movimiento. App de escritorio, 100% local.',
    url: 'https://leoglez10.github.io/finanzas/',
    repo: 'https://github.com/Leoglez10/finanzas',
    tags: ['Tauri', 'Rust', 'Svelte', 'MCP'],
    image: '/images/projects/finanzas.webp',
  },
  {
    id: 12,
    title: 'Nubi',
    description: 'La hice para aprender AWS jugando y practicando en tiempo real, sin cobros reales. Clases guiadas en español y laboratorios que corren en tu propia computadora.',
    url: 'https://leoglez10.github.io/nubi/',
    repo: 'https://github.com/Leoglez10/nubi',
    tags: ['Tauri', 'React', 'Rust', 'AWS'],
    image: '/images/projects/nubi.webp',
  },
  {
    id: 13,
    title: 'Agent Skills',
    description: 'La creé para trabajar más fácil con IA: skills en formato SKILL.md para agentes de código como Claude Code, OpenCode y Codex.',
    url: 'https://leoglez10.github.io/agent-skills/',
    repo: 'https://github.com/Leoglez10/agent-skills',
    tags: ['Agentes de IA', 'SKILL.md', 'Open source'],
    image: '/images/projects/agent-skills.png',
  },
];

/**
 * Broad strokes of the kind of work, replacing the per-project listing.
 * Every line is backed by an entry in `experiences` or `projects`.
 */
export const workDomains = [
  {
    id: 'systems',
    title: 'Sistemas internos y de operación',
    body: 'Inventario, préstamo de equipo y generación de reportes en PDF para una preparatoria y para una empresa de recursos humanos. Software que alguien usa todos los días.',
    stack: ['Tauri', 'React', 'SQLite', 'Docker'],
  },
  {
    id: 'clients',
    title: 'Producto web para clientes y gobierno',
    body: 'Sitios, formularios y captura de información ciudadana. Incluye guanajuatonosune.org para el gobierno de Guanajuato, publicado y mencionado en prensa local.',
    stack: ['React', 'Supabase', 'Tailwind', 'SEO'],
  },
  {
    id: 'ai',
    title: 'IA aplicada a procesos reales',
    body: 'Análisis de CV para apoyar selección basada en evidencia, y automatización de flujos internos que antes se hacían a mano.',
    stack: ['IA generativa', 'Analytics', 'Cloud Run'],
  },
  {
    id: 'craft',
    title: 'Interfaces, juegos y utilidades',
    body: 'Juegos web desplegados en contenedores, landings narrativas y herramientas pequeñas que resuelven una sola cosa bien.',
    stack: ['TypeScript', 'GSAP', 'SASS', 'Vite'],
  },
] as const;

/** Public repository count. Bump it when it drifts; nothing fetches it at runtime. */
export const githubProfile = {
  handle: '@Leoglez10',
  repositories: 25,
  headline: 'Todo el código, a la vista.',
  body: 'Casi todo lo que construyo termina en un repositorio público. Creo en el código abierto porque se aprende leyendo el trabajo de otros, así que dejo el mío disponible para quien quiera revisarlo, aprender de él o levantar un issue.',
};

/**
 * The capabilities terminal reads this directly: `id` doubles as the `--flag`
 * a visitor can type, `name` is the command-line spelling shown in the output,
 * and `level` (1 = fundamentos, 4 = avanzado) drives the meter. The level word
 * beside the meter is derived from the number, never stored twice.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    skills: [
      { name: 'react', level: 4 },
      { name: 'tailwind', level: 4 },
      { name: 'html-css', level: 4 },
      { name: 'javascript', level: 3 },
      { name: 'next.js', level: 2 },
      { name: 'vite', level: 2 },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Cloud',
    skills: [
      { name: 'python', level: 2 },
      { name: 'node', level: 2 },
      { name: 'php', level: 2 },
      { name: 'supabase', level: 2 },
      { name: 'firebase', level: 2 },
      { name: 'c-cpp', level: 1 },
    ],
  },
  {
    id: 'datos',
    title: 'Datos & DevOps',
    skills: [
      { name: 'git', level: 4 },
      { name: 'postgres', level: 2 },
      { name: 'mysql', level: 2 },
      { name: 'docker', level: 2 },
      { name: 'sqlite', level: 1 },
    ],
  },
  {
    id: 'ia',
    title: 'IA & Automatización',
    skills: [
      { name: 'ia-generativa', level: 4 },
      { name: 'prompt-engineering', level: 4 },
      { name: 'automatizacion', level: 2 },
    ],
  },
  {
    id: 'sistemas',
    title: 'Sistemas & Hardware',
    skills: [
      { name: 'windows', level: 4 },
      { name: 'mantenimiento', level: 4 },
      { name: 'linux', level: 2 },
      { name: 'diagnostico-hardware', level: 2 },
    ],
  },
];

export const education: Education[] = [
  {
    institution: 'CUCEI · Universidad de Guadalajara',
    degree: 'Ingeniería en Computación · Licenciatura en curso',
    period: 'Ene 2023 — presente',
  },
  {
    institution: 'Colegio Unión México',
    degree: 'Bachillerato · Graduado con honores y presea al mejor estudiante de la generación',
    period: '2023',
  },
];

export const languages = [
  { name: 'Español', level: 'Nativo' },
  { name: 'Inglés', level: 'B2 · Intermedio alto' },
];

// The source CV supports this credential; unsupported legacy entries stay omitted.
export const certifications = [
  {
    title: 'Complete Web Development Course',
    hours: '82.5 horas',
    description: 'Formación en desarrollo web moderno, arquitectura cliente-servidor y bases de datos relacionales.',
  },
] as const;

/** Short courses, newest first. */
export const courses = [
  { title: 'Introduction to Cybersecurity', by: 'Cisco Networking Academy · Verificable en Credly', when: 'Oct 2026' },
  { title: 'Learn, Connect, Transform: Databases with Oracle', by: 'Oracle Mexico Development Center', when: 'Nov 2025 — Mar 2026 · 40 h' },
  { title: 'Habilidades para la Empleabilidad · JobReady', by: 'Wadhwani Foundation', when: 'Sep 2024 · 113 h' },
] as const;
