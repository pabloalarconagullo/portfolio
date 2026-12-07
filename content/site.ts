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
  role: "Graduado Social y desarrollador web" as string | null,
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
    /** PROPUESTO. Titular principal (es el h1 de la portada). */
    headline: "Del problema real a la herramienta que lo resuelve.",
    /** El mismo titular en sus líneas: en escritorio se componen así, sin depender del ancho. */
    headlineLines: ["Del problema real", "a la herramienta", "que lo resuelve."],
    /** Trabajos que se enseñan en la primera pantalla (por slug; necesitan captura). */
    work: ["a-pie-de-tierra", "graduado-social-red", "pdf-studio"],
    /** PROPUESTO. */
    intro:
      "Diseño y programo webs, aplicaciones a medida y automatizaciones. Como Graduado Social, conozco por dentro el trabajo de una empresa: construyo herramientas que se usan cada día.",
    /** Descripción para buscadores y redes sociales (50–160 caracteres). PROPUESTO. */
    description:
      "Webs profesionales, aplicaciones a medida, automatización y software de escritorio y móvil, diseñados y programados de principio a fin por Pablo Alarcón.",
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
    title: "Cuéntame qué quieres construir",
    /** PROPUESTO. */
    intro:
      "Explícame el problema con tus palabras, aunque aún no sepas cómo resolverlo. Te contesto con preguntas concretas o con una primera propuesta.",
    /**
     * Rangos de presupuesto que ofreces en el formulario. PROPUESTOS: cámbialos o deja la lista
     * vacía para que el campo no aparezca.
     */
    budgets: ["Menos de 500 €", "Entre 500 y 2.000 €", "Más de 2.000 €", "Aún no lo sé"] as string[],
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
