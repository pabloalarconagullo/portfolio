/**
 * Datos personales y textos generales del portfolio.
 *
 * Todo lo que vale `null` es un dato que solo tú conoces: mientras no lo rellenes,
 * la web muestra una marca visible «Pendiente» en su lugar (o lo oculta si es opcional).
 *
 * Los textos marcados con «PROPUESTO» los he redactado a partir de tus proyectos y de tu
 * web profesional, sin añadir años de experiencia, clientes ni cifras: cámbialos por tus palabras.
 */

export type ContactChannel = {
  label: string;
  href: string;
  /** Texto visible, p. ej. el correo o el teléfono. */
  value: string;
};

export type Principle = { title: string; text: string };

export const site = {
  /** Tu nombre tal y como quieres que aparezca. */
  name: "Pablo Alarcón" as string | null,
  /** Cómo te presentas en una línea. */
  role: "Desarrollador web y Graduado Social" as string | null,
  /** Ciudad o zona desde la que trabajas. Opcional. */
  location: "Elche, Alicante" as string | null,
  /** Dominio definitivo, sin barra final. Se usa para SEO, sitemap y redes sociales. */
  url: "https://portfolio-pablo.pabloalarcon.workers.dev" as string | null,
  /** Idioma principal del sitio. */
  locale: "es_ES",

  /** Correo de contacto público. Si es `null`, no se ofrece contacto por correo. */
  email: "contacto@graduadosocialred.es" as string | null,
  /** Otros canales opcionales (WhatsApp, teléfono, agenda de citas…). */
  channels: [
    { label: "Teléfono", href: "tel:+34622957892", value: "622 957 892" },
    { label: "WhatsApp", href: "https://wa.me/34622957892", value: "Escribir por WhatsApp" },
  ] as ContactChannel[],
  /** Perfiles públicos opcionales (GitHub, LinkedIn…). */
  profiles: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/alarconagullopablo/" },
    { label: "GitHub", href: "https://github.com/pabloalarconagullo" },
  ] as {
    label: string;
    href: string;
  }[],

  /**
   * Disponibilidad para nuevos proyectos, p. ej. «Disponible desde enero».
   * Si es `null`, no se muestra.
   */
  availability: null as string | null,

  hero: {
    /** Titular principal (es el h1 de la portada). La portada habla sobre todo a negocios locales. */
    headline: "Webs para negocios que quieren más clientes.",
    /** El mismo titular en sus líneas: en escritorio se componen así, sin depender del ancho. */
    headlineLines: ["Webs para negocios", "que quieren", "más clientes."],
    /** Captura grande del collage de la primera pantalla (por slug; necesita captura). */
    work: ["a-pie-de-tierra"],
    intro:
      "Bares, talleres, clínicas y comercios de Elche y alrededores. Lista en 1–2 semanas, desde 350 € + IVA, y hablas siempre conmigo.",
    /** Descripción para buscadores y redes sociales (50–160 caracteres). */
    description:
      "Webs rápidas y a medida para negocios de Elche y alrededores, desde 350 € + IVA. También aplicaciones y herramientas a medida. Por Pablo Alarcón.",
  },

  about: {
    /** PROPUESTO. Frase de entrada de la sección «Sobre mí». */
    statement: "Entiendo el problema antes de escribir la primera línea de código.",
    /**
     * Párrafos sobre ti. PROPUESTOS: redactados solo con datos de tu web profesional y de tus
     * proyectos (sin años de experiencia, clientes ni cifras). Cámbialos por tus palabras.
     */
    paragraphs: [
      "Soy Graduado Social en Elche (Alicante), especializado en Derecho del Trabajo y de la Seguridad Social. Contratos, nóminas, despidos y plazos son mi trabajo diario, y de ahí salen muchas de las herramientas que ves en esta web.",
      "Diseño y programo cada proyecto de principio a fin: webs profesionales, aplicaciones de escritorio, apps móviles, herramientas que funcionan sin conexión y hasta juegos de lógica.",
      "Conozco por dentro el trabajo de un despacho: notificaciones con plazos que no pueden pasarse, documentos con datos personales y sentencias que hay que citar con exactitud. Por eso construyo herramientas que se pueden comprobar y que se explican sin letra pequeña.",
    ] as string[],
    /** Forma de trabajar. PROPUESTO: cada punto sale de lo que hacen tus proyectos. */
    principles: [
      {
        title: "Se puede comprobar",
        text: "Pruebas automáticas, también en un navegador real con Playwright, en los proyectos que lo necesitan.",
      },
      {
        title: "Tus datos, donde deben estar",
        text: "Si los documentos son sensibles, la aplicación trabaja en tu equipo y no los sube a ningún servidor.",
      },
      {
        title: "Sin letra pequeña",
        text: "Cuando un dato no consta o no es fiable, la herramienta lo dice en lugar de inventarlo.",
      },
      {
        title: "Una sola persona responsable",
        text: "Diseño, código, publicación y mantenimiento: hablas siempre con quien construye.",
      },
    ] satisfies Principle[],
    /** Tecnologías agrupadas (todas aparecen en los proyectos publicados). */
    toolkit: [
      { group: "Webs e interfaces", items: ["Next.js", "React", "TypeScript", "Astro", "Tailwind CSS", "GSAP"] },
      { group: "Escritorio y móvil", items: ["Electron", "Expo", "React Native", "PWA"] },
      { group: "Servidor y datos", items: ["Node.js", "Python", "FastAPI", "Supabase", "SQLite", "Cloudflare Workers"] },
      { group: "Inteligencia artificial", items: ["Claude API", "Ollama", "Whisper"] },
      { group: "Calidad", items: ["Vitest", "Playwright"] },
    ],
  },

  contact: {
    /** PROPUESTO. */
    title: "Pide presupuesto",
    /** PROPUESTO. */
    intro:
      "Cuéntame qué negocio tienes y qué necesitas, con tus palabras. Te respondo en menos de 24 horas laborables con un precio cerrado o con las preguntas que me falten.",
    /**
     * Rangos de presupuesto que ofreces en el formulario. PROPUESTOS: cámbialos o deja la lista
     * vacía para que el campo no aparezca.
     */
    budgets: ["Hasta 350 €", "Entre 350 y 700 €", "Más de 700 €", "Aún no lo sé"] as string[],
    timelines: ["Lo antes posible", "En los próximos 1–3 meses", "Sin fecha, estoy explorando"],
  },

  legal: {
    /** Titular de la web (nombre y apellidos o razón social). El aviso legal exige el nombre completo. */
    owner: "Pablo Alarcón Agulló" as string | null,
    /** NIF/NIE del titular. */
    taxId: null as string | null,
    /** Dirección postal a efectos legales. */
    address: null as string | null,
  },
};

/** Nombre que se usa en títulos cuando aún no has configurado el tuyo. */
export const displayName = site.name ?? "Portfolio";
