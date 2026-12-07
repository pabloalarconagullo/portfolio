"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Movimiento ligado al scroll. Hay uno solo, a propósito:
 *
 * - `data-stretch`: la anchura variable de la fuente se abre con el scroll (firma del pie). Es el
 *   mismo gesto con el que llega el titular de la portada, así que la página empieza y acaba igual.
 *
 * Vive dentro de un `matchMedia` de «sin preferencia de movimiento»: con «reducir movimiento» no se
 * ejecuta nada y la página se ve estática. `data-motion` en <html> indica que está activo.
 */
export function MotionEffects() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const root = document.documentElement;
        root.setAttribute("data-motion", "");

        for (const el of gsap.utils.toArray<HTMLElement>("[data-stretch]")) {
          gsap.fromTo(
            el,
            { "--wdth": 62, yPercent: 30 },
            {
              "--wdth": 125,
              yPercent: 0,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: 0.4 },
            },
          );
        }

        return () => root.removeAttribute("data-motion");
      });

      // Las fuentes y las imágenes cambian alturas: se recalculan los disparadores al tenerlas.
      document.fonts.ready.then(() => ScrollTrigger.refresh());
      return () => mm.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
