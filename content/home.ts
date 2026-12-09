/**
 * Textos de la portada, orientada a negocios locales. Estructura de web de agencia: primera
 * pantalla con webs reales, tipos de web con precio, estrategia (con gráficas ilustrativas),
 * trabajos, qué incluye cada web, método, sobre mí, preguntas, revisión gratis y presupuesto.
 *
 * Nada de cifras, reseñas ni logos de clientes que no existan: cuando haya opiniones reales,
 * se añaden aquí.
 */

export const homeServices = [
  {
    id: "webs",
    title: "Webs para negocios",
    text: "La web que tu cliente abre en el móvil antes de venir: clara, rápida y con lo que busca a mano.",
    points: [
      "Carta, servicios o catálogo con precios",
      "Horario con «abierto ahora» y cómo llegar",
      "Botones de llamar, WhatsApp, reservar o pedir cita",
      "Aviso legal, privacidad y cookies en regla",
    ],
    link: { label: "Ver ejemplos por sector", href: "/negocios#ejemplos" },
  },
  {
    id: "herramientas",
    title: "Herramientas a medida",
    text: "Cuando la hoja de cálculo ya no da más de sí: una aplicación hecha para tu forma de trabajar.",
    points: [
      "Calculadoras y presupuestos automáticos",
      "Catálogos y reservas que actualizas tú",
      "Áreas privadas para clientes o equipo",
      "Aplicaciones que se instalan en el móvil",
    ],
    link: { label: "Ver aplicaciones", href: "/proyectos" },
  },
  {
    id: "google",
    title: "Que te encuentren en Google",
    text: "Una web bonita no sirve si nadie llega. La preparo para las búsquedas de tu zona.",
    points: [
      "SEO técnico y velocidad de carga",
      "Ficha de Google revisada y enlazada",
      "Textos pensados para lo que busca tu cliente",
      "Datos estructurados: horario, dirección y precios",
    ],
    link: { label: "Ver precios", href: "/#precios" },
  },
] as const;

export const homeReview = {
  title: "¿Ya tienes web? Te digo gratis qué mejorar",
  text: "Déjame la dirección y te envío en 48 horas laborables tres cosas concretas que mejoraría: en el móvil, en Google y en lo que tu cliente busca. Sin compromiso.",
} as const;

/** Primera pantalla. Las dos últimas líneas del titular van en el color de acento. */
export const homeHero = {
  label: "Diseño web para negocios · Elche y alrededores",
  lines: ["Webs para", "negocios que", "convierten visitas", "en clientes."],
  accentFrom: 2,
  intro: "Diseño y programo webs para bares, talleres, clínicas y comercios: rápidas, pensadas para el móvil y listas en 1 o 2 semanas, desde 350 € + IVA.",
  checks: ["Presupuesto cerrado antes de empezar", "Te respondo en menos de 24 h laborables, sin compromiso"],
  /** Capturas de escritorio de la fila de pantallas (la del centro, más grande). */
  screens: [
    // Capturas altas (960 × 1200, ventana de 1440 px): al pasar el ratón la pantalla se levanta
    // y enseña la parte de la página que queda por debajo.
    { src: "/hero/bar.webp", label: "Casa Ventura, bar" },
    { src: "/hero/a-pie-de-tierra-vinos.webp", label: "A Pie de Tierra, bodega: sus vinos" },
    { src: "/hero/peluqueria.webp", label: "Estudio Alba, peluquería" },
  ],
} as const;

/** Franja de servicios bajo la primera pantalla. */
export const homeBand = ["Webs para negocios", "Reservas y citas online", "Cartas y catálogos", "SEO local", "Rediseño web", "Mantenimiento", "Aplicaciones a medida"] as const;

/** Tipos de web, en filas con imagen, qué incluye y precio (los precios salen de pricing.ts). */
export const homeTypes = [
  {
    plan: "web-basica",
    image: "/ejemplos/capturas/bar-escritorio.webp",
    text: "Una sola página con todo lo que tu cliente busca en el móvil: qué ofreces, cuánto cuesta, cuándo abres y cómo llegar.",
  },
  {
    plan: "web-completa",
    image: "/ejemplos/capturas/fisio-escritorio.webp",
    text: "Varias páginas para contar bien tu negocio y aparecer en más búsquedas. Textos y fotos que podéis cambiar vosotros.",
  },
  {
    plan: "mantenimiento",
    image: "/ejemplos/capturas/peluqueria-escritorio.webp",
    text: "Me ocupo de que la web siga funcionando: alojamiento, copias, actualizaciones y los cambios pequeños del día a día.",
  },
] as const;

/** Web o herramienta a medida: fila final de la tabla de tipos, sin precio fijo. */
export const homeCustom = {
  name: "Aplicación a medida",
  image: "/ejemplos/capturas/taller-escritorio.webp",
  text: "Reservas con reglas propias, áreas privadas, calculadoras o conexión con tus programas. Te preparo una propuesta cerrada.",
} as const;

/**
 * Bloque de estrategia, al estilo de las tarjetas con gráfica. Las gráficas son ILUSTRATIVAS
 * (decisión del usuario, 7-dic-2026): no hay datos de clientes reales detrás y así se indica.
 */
export const homeStrategy = {
  title: "Webs pensadas para traer clientes",
  intro: "Una web no es un fin: es la forma en que te encuentra quien todavía no te conoce. Así la trabajo.",
  note: "Gráficos ilustrativos: no corresponden a datos de un cliente concreto.",
  cards: [
    {
      chart: "growth",
      title: "Estrategia SEO enfocada a negocio real",
      text: [["No trabajo para subir gráficas sin sentido. "], ["Cada acción de SEO o diseño se hace para ayudarte a conseguir nuevos clientes.", true]],
    },
    {
      chart: "dashboard",
      title: "Transparencia con el cliente",
      text: [["Te explico cada paso, por qué lo hago y qué impacto tiene en tu proyecto. "], ["Sin tecnicismos innecesarios ni letra pequeña.", true], [" Sabes siempre en qué punto estás y hacia dónde vamos."]],
    },
    {
      chart: "keywords",
      title: "Soluciones a medida, no fórmulas genéricas",
      text: [["Cada proyecto es distinto y así lo trato. "], ["Analizo tu sector, tu competencia y tus objetivos para que consigas posicionar más arriba.", true]],
    },
  ],
} as const satisfies {
  title: string;
  intro: string;
  note: string;
  cards: readonly { chart: "growth" | "dashboard" | "keywords"; title: string; text: readonly (readonly [string] | readonly [string, true])[] }[];
};

/** Lo que llevan todas las webs. */
export const homeIncluded = {
  title: "Lo que llevan todas mis webs",
  text: "Además del diseño, todas las webs que entrego cargan rápido, están preparadas para Google y son tuyas desde el primer día.",
  items: [
    { title: "Pensada para el móvil", text: "Se diseña primero para el teléfono, que es desde donde te buscan la mayoría de tus clientes." },
    { title: "Preparada para Google", text: "Estructura, títulos, velocidad y datos de tu negocio (horario, dirección, precios) para las búsquedas de tu zona." },
    { title: "Rápida y ligera", text: "Imágenes optimizadas y código limpio: abre al momento, también con mala cobertura." },
    { title: "Botones que traen clientes", text: "Llamar, WhatsApp, reservar o pedir cita, siempre a mano, sin buscarlos." },
    { title: "Legal en regla", text: "Aviso legal, privacidad y cookies, con lo que pide la normativa española." },
    { title: "La web es tuya", text: "Dominio, textos y fotos a tu nombre. Si un día quieres irte, te llevas todo." },
  ],
} as const;

/** Método para una web de negocio. La numeración es información: es una secuencia. */
export const homeSteps = [
  { title: "Hablamos", text: "Me cuentas tu negocio y qué quieres conseguir. Te doy un precio cerrado antes de empezar." },
  { title: "Contenido", text: "Reunimos textos, fotos y precios. Si no los tienes, te ayudo a prepararlos pensando en Google." },
  { title: "Diseño", text: "Te enseño la web funcionando en una dirección de prueba y ajustamos lo que haga falta." },
  { title: "Revisión", text: "Repaso el móvil, la velocidad, los formularios y el SEO técnico antes de publicar." },
  { title: "Publicación", text: "La web sale con tu dominio y te enseño a cambiar lo que necesites. Si quieres, sigo con el mantenimiento." },
] as const;

/** Sobre mí, en la tarjeta de acento. Cifras solo comprobables (precio, plazo, ubicación). */
export const homeAbout = {
  label: "Sobre mí",
  title: "Diseño web en Elche, de principio a fin",
  paragraphs: [
    "Soy Pablo Alarcón, desarrollador web y Graduado Social en Elche. Diseño y programo cada web yo mismo, desde la primera conversación hasta que está publicada.",
    "Me sitúo en un punto intermedio: más cuidado y atención que una web de plantilla, sin los precios de una agencia grande. Y hablas siempre con quien hace tu web.",
  ],
  stats: [
    { value: "350 €", label: "Precio desde, + IVA" },
    { value: "1–2", label: "Semanas de entrega" },
    { value: "100 %", label: "Diseño a medida" },
    { value: "Elche", label: "Alicante" },
  ],
} as const;

/** Preguntas frecuentes de la portada. Respuestas coherentes con pricing.ts. */
export const homeFaq = [
  { q: "¿Cuánto cuesta una web para mi negocio?", a: "La web básica, de una página, cuesta 350 € + IVA, y la web completa, con varias páginas y contenido editable, 700 € + IVA. El mantenimiento es opcional: 20 € + IVA al mes, sin permanencia." },
  { q: "¿Cuánto se tarda en hacer la web?", a: "La web básica está lista en una semana y la completa en unas dos, contando desde que tengo los textos y las fotos." },
  { q: "¿Qué necesito darte para empezar?", a: "El nombre de tu negocio, qué ofreces y a qué precio, el horario y algunas fotos. Si no tienes textos, te ayudo a escribirlos." },
  { q: "¿Podré cambiar yo los textos y las fotos?", a: "Sí, en la web completa. En la básica, o si prefieres no tocar nada, me lo pides y lo cambio yo dentro del mantenimiento." },
  { q: "¿La web saldrá en Google?", a: "Sale preparada para que Google la entienda: títulos, velocidad, datos del negocio y enlace con tu ficha de Google. Nadie serio puede garantizar una posición concreta, pero sí hacerlo bien desde el principio." },
  { q: "¿Rediseñas webs que ya existen?", a: "Sí. Y si ya tienes web, te digo gratis tres cosas concretas que mejoraría: tienes el formulario más abajo." },
  { q: "¿El dominio y el alojamiento están incluidos?", a: "El dominio .es va aparte (unos 10 € al año) y queda a tu nombre. El alojamiento está incluido en el mantenimiento." },
  { q: "¿Cómo se paga?", a: "La mitad al empezar y la otra mitad al publicar. También puedo facturar a través de Malt." },
] as const;
