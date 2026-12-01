import { ViewTransition, type ReactNode } from "react";

/**
 * Transición entre páginas: la que sale se desvanece hacia arriba y la que entra sube.
 * Va en cada page.tsx (en el layout no se dispararía, porque el layout persiste).
 * La captura compartida entre la portada y su caso tiene su propia transición («morph»).
 * Con «reducir movimiento», globals.css anula todas las animaciones de transición.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      {children}
    </ViewTransition>
  );
}
