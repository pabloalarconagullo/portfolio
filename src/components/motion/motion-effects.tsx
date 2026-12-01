"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { usePathname } from "next/navigation";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/**
 * Efectos con GSAP que se declaran con atributos en el marcado, sin JavaScript en cada componente:
 *
 * - `data-split="lines"`: cada línea sube desde detrás de una máscara al llegar (títulos de sección).
 * - `data-parallax="8"`: el elemento se desplaza ese porcentaje con el scroll, más despacio que la página.
 * - `data-magnetic`: el botón se deja atraer por el puntero.
 * - `data-cursor`: su `.cursor-label` sigue al puntero dentro del elemento (capturas enlazadas).
 * - `data-process`: línea de tiempo fijada; el scroll rellena el progreso y enciende cada paso.
 * - `data-stretch`: la anchura variable de la fuente se abre con el scroll (firma del pie).
 *
 * Todo vive dentro de un `matchMedia` de «sin preferencia de movimiento»: con «reducir movimiento»
 * no se ejecuta nada y la página se ve estática. Los textos divididos se restauran al terminar,
 * para devolver a React el DOM tal y como lo dejó.
 */
export function MotionEffects() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const root = document.documentElement;
        root.setAttribute("data-motion", "");
        const cleanups: (() => void)[] = [];

        // Títulos de sección: líneas que suben desde detrás de una máscara.
        for (const el of gsap.utils.toArray<HTMLElement>("[data-split='lines']")) {
          const split = SplitText.create(el, { type: "lines", mask: "lines" });
          gsap.from(split.lines, {
            yPercent: 110,
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.12,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
            onComplete: () => split.revert(),
          });
        }

        // Parallax suave (solo transform).
        for (const el of gsap.utils.toArray<HTMLElement>("[data-parallax]")) {
          const amount = Number(el.dataset.parallax) || 8;
          gsap.fromTo(
            el,
            { yPercent: -amount },
            {
              yPercent: amount,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        }

        // Firma del pie: el eje de anchura de la fuente se abre de estrecha a expandida con el scroll.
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

        // Línea de tiempo del proceso: el bloque se queda fijo (sticky en CSS) mientras el scroll avanza.
        for (const el of gsap.utils.toArray<HTMLElement>("[data-process]")) {
          const fill = el.querySelector<HTMLElement>("[data-process-fill]");
          const steps = gsap.utils.toArray<HTMLElement>("[data-process-step]", el);
          if (fill) gsap.set(fill, { scaleX: 0 });
          ScrollTrigger.create({
            trigger: el,
            // De cuando el bloque se fija (mismo «top» que el sticky del CSS) a cuando se suelta.
            start: () => {
              const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
              return `top ${Math.max(4.5 * rem + 2 * rem, window.innerHeight / 2 - 15 * rem)}px`;
            },
            end: "bottom bottom",
            invalidateOnRefresh: true,
            scrub: true,
            onUpdate: (self) => {
              if (fill) gsap.set(fill, { scaleX: self.progress });
              const current = Math.min(steps.length - 1, Math.floor(self.progress * steps.length));
              steps.forEach((step, i) => step.toggleAttribute("data-active", i <= current));
            },
          });
        }

        return () => {
          cleanups.forEach((c) => c());
          root.removeAttribute("data-motion");
        };
      });

      // Botones magnéticos: solo con ratón (no en táctil).
      mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
        const cleanups: (() => void)[] = [];
        for (const el of gsap.utils.toArray<HTMLElement>("[data-magnetic]")) {
          const x = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
          const y = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            x((e.clientX - r.left - r.width / 2) * 0.3);
            y((e.clientY - r.top - r.height / 2) * 0.4);
          };
          const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.4)" });
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
          });
        }
        // Etiqueta «Ver caso» que sigue al puntero sobre las capturas enlazadas.
        for (const el of gsap.utils.toArray<HTMLElement>("[data-cursor]")) {
          const label = el.querySelector<HTMLElement>(".cursor-label");
          if (!label) continue;
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            label.style.setProperty("--cx", `${e.clientX - r.left}px`);
            label.style.setProperty("--cy", `${e.clientY - r.top}px`);
          };
          el.addEventListener("pointermove", move);
          cleanups.push(() => el.removeEventListener("pointermove", move));
        }
        return () => cleanups.forEach((c) => c());
      });

      // Las fuentes y las imágenes cambian alturas: se recalculan los disparadores al tenerlas.
      document.fonts.ready.then(() => ScrollTrigger.refresh());
      return () => mm.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
