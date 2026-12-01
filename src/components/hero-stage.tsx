"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Contenedor del hero. Con ratón y sin «reducir movimiento», sigue al puntero con un fotograma
 * por evento como máximo y publica su posición en variables CSS:
 * --mx/--my (foco de luz del fondo) y --px/--py (desplazamiento de las ventanas por profundidad).
 */
export function HeroStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    const query = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!el || !query.matches) return;

    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.style.setProperty("--mx", `${(x * 100).toFixed(2)}%`);
        el.style.setProperty("--my", `${(y * 100).toFixed(2)}%`);
        el.style.setProperty("--px", ((x - 0.5) * -24).toFixed(2));
        el.style.setProperty("--py", ((y - 0.5) * -18).toFixed(2));
      });
    };
    const leave = () => {
      el.style.setProperty("--px", "0");
      el.style.setProperty("--py", "0");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <section ref={ref} aria-labelledby="hero-titulo" className="hero theme-night">
      {children}
    </section>
  );
}
