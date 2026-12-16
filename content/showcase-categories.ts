import type { StaticImageData } from "next/image";

/**
 * Tipos y categorías del escaparate. Van aparte de showcase.ts porque los usa un componente de
 * navegador: si los importara de allí, se descargaría el contenido de todos los proyectos.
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
  image: Pick<StaticImageData, "src" | "width" | "height">;
  alt: string;
};
