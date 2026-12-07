import type { StaticImageData } from "next/image";

import { negocios } from "./negocios";
import { visibleProjects } from "./projects";

/**
 * Escaparate de la portada: todas las webs y aplicaciones en un solo sitio, con filtro.
 *
 * - Webs de negocio: proyectos reales publicados para negocios y profesionales.
 * - Ejemplos por sector: las webs de ejemplo de public/ejemplos (negocios ficticios).
 * - Aplicaciones: el resto de proyectos con captura (herramientas, apps móviles, juegos…).
 *
 * Un proyecto nuevo entra solo en «Aplicaciones» si tiene captura; para que salga como web de
 * negocio, añade su `slug` a `businessSlugs`.
 */

export type ShowcaseCategory = "negocio" | "ejemplo" | "aplicacion";

export const showcaseCategories: { id: ShowcaseCategory; label: string }[] = [
  { id: "negocio", label: "Webs de negocio" },
  { id: "ejemplo", label: "Ejemplos por sector" },
  { id: "aplicacion", label: "Aplicaciones" },
];

export type ShowcaseItem = {
  id: string;
  title: string;
  category: ShowcaseCategory;
  /** Una línea: qué es. */
  summary: string;
  href: string;
  image: StaticImageData | { src: string; width: number; height: number };
  alt: string;
};

/** Webs reales de negocios y profesionales, en este orden. */
const businessSlugs = ["a-pie-de-tierra", "cym-web", "pablo-alarcon", "graduado-social-red", "web-boda"];

const withImage = visibleProjects.filter((p) => !!p.image);

const business: ShowcaseItem[] = businessSlugs.flatMap((slug) => {
  const p = withImage.find((x) => x.slug === slug);
  return p?.image
    ? [{ id: p.slug, title: p.title, category: "negocio" as const, summary: p.summary, href: `/proyectos/${p.slug}`, image: p.image.src, alt: p.image.alt }]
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
    image: p.image!.src,
    alt: p.image!.alt,
  }));

export const showcase: ShowcaseItem[] = [...business, ...examples, ...apps];
