/**
 * Página /negocios: la oferta para negocios locales (bares, talleres, clínicas, comercios…).
 *
 * Es la página que se enlaza en los correos de primer contacto. Cuenta lo mismo y en el mismo
 * orden que la hoja de presentación (salvo la primera pantalla) en PDF (~/Documents/Malt/presentacion-pablo-alarcon.html):
 * si cambias algo aquí, cámbialo también allí. Los precios salen de content/pricing.ts.
 *
 * Trato de «vosotros», como el PDF.
 */

export type Item = { title: string; text: string };

export const negocios = {
  /**
   * Primera pantalla: qué, para quién y por cuánto, en lo que se lee en tres segundos.
   * Aquí se aparta a propósito del PDF (que abre con «Webs rápidas y a medida…»): quien llega
   * desde un correo ya conoce la propuesta y lo que necesita es reconocerse.
   */
  headline: "Webs para bares, talleres y comercios de Elche.",
  intro:
    "Lista en 1–2 semanas y desde 350 € + IVA. La diseño y la programo yo: habláis siempre con la misma persona.",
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
    { slug: "bar", short: "Bar", sector: "Bar y restaurante", name: "Casa Ventura", text: "Carta con precios, horario con «abierto ahora» y reservas por WhatsApp." },
    { slug: "taller", short: "Taller", sector: "Taller mecánico", name: "Taller Vidal", text: "Servicios con precio orientativo, garantía y cita previa en dos pasos." },
    { slug: "fisio", short: "Fisio", sector: "Fisioterapia y clínicas", name: "Fisioterapia Soler", text: "Tratamientos con duración y precio, primera visita explicada y cita." },
    { slug: "peluqueria", short: "Peluquería", sector: "Peluquería y estética", name: "Estudio Alba", text: "Servicios y precios, el estudio y reserva de cita." },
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
