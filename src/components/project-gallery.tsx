"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import type { GalleryShot } from "@content/projects";

import { PhoneFrame } from "./phone-frame";

/**
 * Galería del caso de estudio: pantallas de escritorio en rejilla (la primera, ancha) y las de
 * móvil en marcos de teléfono. Cada imagen se amplía en un visor (diálogo nativo): Esc cierra,
 * las flechas pasan de una a otra y el foco vuelve a la miniatura al cerrar.
 */
export function ProjectGallery({ title, shots }: { title: string; shots: GalleryShot[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const desktop = shots.map((s, i) => ({ ...s, i })).filter((s) => !s.mobile);
  const mobile = shots.map((s, i) => ({ ...s, i })).filter((s) => s.mobile);

  const show = (i: number) => {
    setOpen(i);
    dialog.current?.showModal();
  };
  const close = useCallback(() => dialog.current?.close(), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + shots.length) % shots.length)), [shots.length]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onClose = () => {
      setOpen((i) => {
        if (i !== null) triggers.current[i]?.focus();
        return null;
      });
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    el.addEventListener("close", onClose);
    el.addEventListener("keydown", onKey);
    return () => {
      el.removeEventListener("close", onClose);
      el.removeEventListener("keydown", onKey);
    };
  }, [step]);

  const current = open === null ? null : shots[open];

  return (
    <>
      {desktop.length > 0 && (
        <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
          {desktop.map((s, k) => (
            <li key={s.i} data-reveal="" className={k === 0 && desktop.length % 2 === 1 ? "md:col-span-2" : ""} style={{ ["--i" as string]: k }}>
              <figure>
                <button
                  ref={(el) => {
                    triggers.current[s.i] = el;
                  }}
                  type="button"
                  onClick={() => show(s.i)}
                  className="group block w-full overflow-hidden rounded-xl bg-white shadow-[0_0_0_1px_rgb(10_14_38/0.08),0_30px_60px_-30px_rgb(8_11_31/0.45)]"
                >
                  <span className="sr-only">Ampliar: </span>
                  <Image
                    src={s.src}
                    alt={s.alt}
                    placeholder="blur"
                    sizes={k === 0 && desktop.length % 2 === 1 ? "(min-width: 64rem) 58rem, 100vw" : "(min-width: 64rem) 29rem, (min-width: 48rem) 50vw, 100vw"}
                    className="h-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025] motion-reduce:transition-none"
                  />
                </button>
                <figcaption className="mt-3 text-sm text-fg-2">{s.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )}

      {mobile.length > 0 && (
        <ul className="mt-12 flex flex-wrap justify-center gap-8 rounded-[1.75rem] bg-night px-6 py-12 sm:gap-12 md:py-16">
          {mobile.map((s, k) => (
            <li key={s.i} data-reveal="" style={{ ["--i" as string]: k }} className="w-[12.5rem] sm:w-[14rem]">
              <figure>
                <button
                  ref={(el) => {
                    triggers.current[s.i] = el;
                  }}
                  type="button"
                  onClick={() => show(s.i)}
                  className="block w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 motion-reduce:transition-none"
                >
                  <span className="sr-only">Ampliar: </span>
                  <PhoneFrame src={s.src} alt={s.alt} sizes="14rem" />
                </button>
                <figcaption className="mt-4 text-center text-sm text-white/70">{s.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialog}
        aria-label={current ? `${title}: ${current.caption}` : title}
        data-lenis-prevent=""
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="lightbox"
      >
        {current && (
          <div className="flex h-full flex-col gap-4 p-4 sm:p-8">
            <div className="flex items-center justify-between gap-4 text-white">
              <p className="text-sm sm:text-base">
                <span className="font-semibold">{current.caption}</span>{" "}
                <span className="num text-white/60">
                  {(open ?? 0) + 1} de {shots.length}
                </span>
              </p>
              <button type="button" onClick={close} className="btn btn-ghost btn-sm border-white/30 text-white [--btn-fill:#fff] [--btn-fill-ink:var(--ink)]">
                Cerrar
              </button>
            </div>
            <div className="relative min-h-0 flex-1">
              <Image
                key={open}
                src={current.src}
                alt={current.alt}
                fill
                loading="eager"
                sizes="100vw"
                className={`object-contain ${current.mobile ? "rounded-[1.5rem]" : "rounded-lg"}`}
              />
            </div>
            {shots.length > 1 && (
              <div className="flex justify-center gap-3">
                <button type="button" onClick={() => step(-1)} className="btn btn-ghost btn-sm border-white/30 text-white [--btn-fill:#fff] [--btn-fill-ink:var(--ink)]">
                  Anterior
                </button>
                <button type="button" onClick={() => step(1)} className="btn btn-lime btn-sm">
                  Siguiente
                </button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
