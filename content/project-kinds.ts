/**
 * Tipos de proyecto. Van aparte de projects.ts porque los usa el filtro, que se ejecuta en el
 * navegador: si los importara de allí, se descargaría el contenido de todos los proyectos.
 */
export type ProjectKind = "web" | "escritorio" | "local" | "pwa" | "juego" | "movil";

export const kindLabels: Record<ProjectKind, string> = {
  web: "Web",
  escritorio: "Escritorio",
  local: "Funciona en local",
  pwa: "Instalable (PWA)",
  juego: "Juego",
  movil: "App móvil",
};
