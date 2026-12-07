/**
 * Textos de la portada, orientada a negocios locales (estructura inspirada en las webs de
 * agencia: servicios, trabajos, casos, por qué, proceso, precios, revisión gratis y presupuesto).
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

/** Casos destacados: proyecto real (por slug) y lo que se cuenta de él. */
export const homeCases = [
  {
    slug: "a-pie-de-tierra",
    kicker: "Bodega",
    title: "Una web que cuenta el vino como se hace",
    text: "Para una bodega pequeña de garnacha: la viña crece y la copa se sirve mientras bajas, en español e inglés, con fichas de cada vino para distribuidores y restaurantes.",
  },
  {
    slug: "cym-web",
    kicker: "Asesoría",
    title: "Una asesoría que se explica sola",
    text: "Renovación de la web de una asesoría fiscal, laboral y contable: servicios por áreas con preguntas frecuentes, equipo, actualidad y contacto, sin perder las direcciones de la web anterior.",
  },
  {
    slug: "graduado-social-red",
    kicker: "Portal profesional",
    title: "Un portal que trabaja cada día",
    text: "Calculadoras laborales, convenios colectivos, sentencias comentadas y novedades del BOE en un solo sitio, para despachos que lo consultan a diario.",
  },
] as const;

export const homeWhy = [
  {
    title: "Hablas con quien lo hace",
    text: "Sin comerciales ni intermediarios: la persona que diseña y programa tu web es la que te coge el teléfono.",
  },
  {
    title: "Precio cerrado, sin sorpresas",
    text: "Sabes lo que pagas antes de empezar: 350 € o 700 € + IVA, y mantenimiento opcional de 20 € al mes.",
  },
  {
    title: "La web es tuya",
    text: "Dominio, textos y fotos a tu nombre. Si un día quieres irte, te llevas todo sin pedir permiso a nadie.",
  },
] as const;

export const homeReview = {
  title: "¿Ya tienes web? Te digo gratis qué mejorar",
  text: "Déjame la dirección y te envío en 48 horas laborables tres cosas concretas que mejoraría: en el móvil, en Google y en lo que tu cliente busca. Sin compromiso.",
} as const;
