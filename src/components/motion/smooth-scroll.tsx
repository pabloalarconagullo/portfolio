"use client";

import type Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Scroll suave con Lenis, solo con ratón o trackpad y sin «reducir movimiento». En táctil el
 * scroll nativo ya es suave, así que el móvil ni siquiera descarga la librería.
 */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)").matches) return;

    let cancelled = false;
    import("lenis").then(({ default: LenisClass }) => {
      if (!cancelled) lenisRef.current = new LenisClass({ lerp: 0.1, autoRaf: true });
    });

    // Enlaces a secciones de la portada («/#precios»): desplazamiento suave con Lenis, compensando la cabecera.
    // El menú móvil se queda con el comportamiento normal (cierra el panel al navegar).
    const onClick = (e: MouseEvent) => {
      const lenis = lenisRef.current;
      if (!lenis || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>("a[href^='/#']");
      if (!link || link.closest("#menu-movil") || window.location.pathname !== "/") return;
      const id = link.getAttribute("href")!.slice(2);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      e.stopPropagation();
      const header = parseFloat(getComputedStyle(document.documentElement).fontSize) * 5.75;
      lenis.scrollTo(target, { offset: -header, duration: 1.2 });
      history.pushState(null, "", `#${id}`);
    };
    window.addEventListener("click", onClick, true);

    return () => {
      cancelled = true;
      window.removeEventListener("click", onClick, true);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Página nueva: medidas nuevas.
  useEffect(() => {
    lenisRef.current?.resize();
  }, [pathname]);

  return null;
}
