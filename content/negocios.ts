/**
 * Página /negocios: la oferta para negocios locales (bares, talleres, clínicas, comercios…).
 *
 * Es la página que se enlaza en los correos de primer contacto. Cuenta lo mismo y en el mismo
 * orden que la hoja de presentación en PDF (~/Documents/Malt/presentacion-pablo-alarcon.html):
 * si cambias algo aquí, cámbialo también allí. Los precios salen de content/pricing.ts.
 *
 * Trato de «vosotros», como el PDF.
 */

export type Item = { title: string; text: string };

export const negocios = {
  eyebrow: "Webs para negocios · Elche y alrededores",
  headline: "Webs rápidas y a medida para que os encuentren y os elijan.",
  intro:
    "Diseño y programo webs para negocios de la zona: de la primera charla a la web publicada, sin plantillas genéricas y con un único interlocutor.",
  stats: [
    { value: "1–2 semanas", label: "de la charla a la web publicada" },
    { value: "Desde 350 €", label: "precio cerrado, sin sorpresas" },
    { value: "100 % móvil", label: "pensada primero para el teléfono" },
  ],
  services: [
    {
      title: "Webs para negocios",
      text: "Carta o servicios, horario, mapa, reseñas de Google y botones de llamar, WhatsApp, reservar o pedir cita.",
    },
    {
      title: "Herramientas a medida",
      text: "Calculadoras, buscadores, catálogos que actualizáis vosotros, áreas privadas y aplicaciones que se instalan en el móvil.",
    },
    {
      title: "Visibilidad en Google",
      text: "SEO técnico, velocidad de carga, ficha de Google revisada y textos pensados para las búsquedas de vuestra zona.",
    },
  ] satisfies Item[],
  /**
   * Webs de ejemplo por sector (negocios ficticios), en public/ejemplos/<slug>/index.html.
   * La captura de móvil está en public/ejemplos/capturas/<slug>.webp (780 × 1688).
   */
  examples: [
    { slug: "bar", sector: "Bar y restaurante", name: "Casa Ventura", text: "Carta con precios, horario con «abierto ahora» y reservas por WhatsApp." },
    { slug: "taller", sector: "Taller mecánico", name: "Taller Vidal", text: "Servicios con precio orientativo, garantía y cita previa en dos pasos." },
    { slug: "fisio", sector: "Fisioterapia y clínicas", name: "Fisioterapia Soler", text: "Tratamientos con duración y precio, primera visita explicada y cita." },
    { slug: "peluqueria", sector: "Peluquería y estética", name: "Estudio Alba", text: "Servicios y precios, el estudio y reserva de cita." },
  ],
  /** Trabajos que se enseñan, por `slug` de content/projects.ts (necesitan captura). */
  workSlugs: ["pablo-alarcon", "cym-web", "a-pie-de-tierra", "graduado-social-red"],
  steps: [
    { title: "Charla de 20 minutos", text: "en vuestro local para ver qué queréis destacar." },
    { title: "Me pasáis textos, logo y fotos", text: "(o las hacemos ese día)." },
    { title: "Primera versión en pocos días", text: "para verla en el móvil." },
    { title: "Publicación", text: "con vuestro dominio y ficha de Google enlazada." },
  ] satisfies Item[],
  guarantees: [
    { title: "Rápida", text: "páginas ligeras servidas desde una red global (CDN)." },
    { title: "Segura", text: "HTTPS, copias de seguridad y actualizaciones." },
    { title: "Probada", text: "tests automáticos en navegador antes de publicar." },
    { title: "Legal", text: "aviso legal, privacidad y cookies (RGPD y LSSI)." },
    { title: "Vuestra", text: "dominio y contenidos a vuestro nombre." },
  ] satisfies Item[],
  cta: {
    title: "¿Hablamos?",
    text: "Llamadme, escribidme por WhatsApp o mandadme un correo y os preparo una propuesta sin compromiso.",
  },
};
