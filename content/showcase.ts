import { negocios } from "./negocios";
import { visibleProjects } from "./projects";
import type { ShowcaseItem } from "./showcase-categories";

/**
 * Escaparate de la portada: todas las webs y aplicaciones en un solo sitio, con filtro.
 *
 * - Webs de negocio: webs hechas para negocios y profesionales (no todas están publicadas: no digas que lo están).
 * - Ejemplos por sector: las webs de ejemplo de public/ejemplos (negocios ficticios).
 * - Aplicaciones: el resto de proyectos con captura (herramientas, apps móviles, juegos…).
 *
 * Un proyecto nuevo entra solo en «Aplicaciones» si tiene captura; para que salga como web de
 * negocio, añade su `slug` a `businessSlugs`.
 */

/** Webs de negocios y profesionales, en este orden. */
const businessSlugs = ["a-pie-de-tierra", "cym-web", "pablo-alarcon", "graduado-social-red"];

/** Solo ruta y medidas: la miniatura borrosa de cada captura engordaría el HTML de la portada. */
const size = ({ src, width, height }: ShowcaseItem["image"]) => ({ src, width, height });

const withImage = visibleProjects.filter((p) => !!p.image);

const business: ShowcaseItem[] = businessSlugs.flatMap((slug) => {
  const p = withImage.find((x) => x.slug === slug);
  return p?.image
    ? [{ id: p.slug, title: p.title, category: "negocio" as const, summary: p.summary, href: `/proyectos/${p.slug}`, image: size(p.image.src), alt: p.image.alt }]
    : [];
});

const examples: ShowcaseItem[] = negocios.examples.map((ex) => ({
  id: `ejemplo-${ex.slug}`,
  title: ex.name,
  category: "ejemplo",
  summary: `${ex.sector}. ${ex.text}`,
  href: `/ejemplos/${ex.slug}`,
  image: { src: `/ejemplos/capturas/${ex.slug}-escritorio.webp`, width: 1200, height: 750 },
  alt: `Web de ejemplo de ${ex.name}, ${ex.sector.toLowerCase()}`,
}));

const apps: ShowcaseItem[] = withImage
  .filter((p) => !businessSlugs.includes(p.slug))
  .map((p) => ({
    id: p.slug,
    title: p.title,
    category: "aplicacion",
    summary: p.summary,
    href: `/proyectos/${p.slug}`,
    image: size(p.image!.src),
    alt: p.image!.alt,
  }));

export const showcase: ShowcaseItem[] = [...business, ...examples, ...apps];
