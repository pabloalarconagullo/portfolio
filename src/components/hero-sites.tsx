"use client";

import Image from "next/image";
import { useState } from "react";

export type HeroSite = { slug: string; short: string; name: string };

/** Captura de la web entera en escritorio (960 px de ancho) y de la primera pantalla en el móvil. */
const full: Record<string, { h: number }> = {
  bar: { h: 2611 },
  taller: { h: 3193 },
  fisio: { h: 2718 },
  peluqueria: { h: 1885 },
};
const fullSrc = (slug: string) => `/ejemplos/capturas/${slug}-completa.webp`;
const phoneSrc = (slug: string) => `/ejemplos/capturas/${slug}.webp`;

/**
 * Primera pantalla de /negocios: cada web de ejemplo completa, en un navegador de escritorio,
 * con su versión de móvil delante.
 *
 * - Escritorio: un navegador con la web entera; al pasar el ratón o llegar con el teclado, la
 *   web se recorre de arriba abajo. Debajo, un botón por sector cambia de ejemplo.
 * - Móvil: una tira deslizable con los cuatro navegadores.
 *
 * Con «reducir movimiento», no hay recorrido: se ve la parte de arriba. Cada captura enlaza
 * con su web de ejemplo.
 */
export function HeroSites({ items }: { items: HeroSite[] }) {
  const [current, setCurrent] = useState(0);
  const active = items[current];
  if (!active) return null;

  return (
    <>
      <ul className="hero-sites-strip -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 md:-mx-10 md:scroll-px-10 md:px-10 lg:hidden">
        {items.map((item, i) => (
          <li key={item.slug} className="w-[82%] shrink-0 snap-start sm:w-[60%]">
            <a href={`/ejemplos/${item.slug}`} className="block">
              <span className="hero-browser block">
                <Bar />
                <Image
                  src={fullSrc(item.slug)}
                  alt={`Web de ejemplo de ${item.name}`}
                  width={960}
                  height={full[item.slug]?.h ?? 2400}
                  sizes="(min-width: 40rem) 60vw, 82vw"
                  priority={i < 2}
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </span>
              <span className="mt-2 block text-[0.9rem] text-fg-2">{item.short}</span>
            </a>
          </li>
        ))}
      </ul>

      <div className="hidden lg:block">
        <a href={`/ejemplos/${active.slug}`} className="hero-site group relative block pb-[9%] pr-[7%]">
          <span className="sr-only">Abrir la web de ejemplo de {active.name}</span>
          <span className="hero-browser block">
            <Bar />
            <span className="relative block aspect-[16/10]">
              {items.map((item, i) => (
                <Image
                  key={item.slug}
                  src={fullSrc(item.slug)}
                  alt=""
                  width={960}
                  height={full[item.slug]?.h ?? 2400}
                  sizes="42vw"
                  priority={i === 0}
                  data-active={i === current ? "" : undefined}
                  className="hero-site-img absolute inset-0 h-full w-full object-cover object-top"
                />
              ))}
            </span>
          </span>
          <span className="hero-site-phone absolute bottom-0 right-0 block w-[24%]">
            {items.map((item, i) => (
              <Image
                key={item.slug}
                src={phoneSrc(item.slug)}
                alt=""
                width={780}
                height={1688}
                sizes="10rem"
                data-active={i === current ? "" : undefined}
                className={`hero-site-img aspect-[780/1500] w-full object-cover object-top ${i === 0 ? "relative" : "absolute inset-0"}`}
              />
            ))}
          </span>
        </a>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label="Elegir un sector" className="flex flex-wrap gap-2">
            {items.map((item, i) => (
              <button
                key={item.slug}
                type="button"
                aria-pressed={i === current}
                onClick={() => setCurrent(i)}
                className="hero-site-tab"
              >
                {item.short}
              </button>
            ))}
          </div>
          <p className="text-[0.9rem] text-fg-2">Pasa el ratón por la web para verla entera</p>
        </div>
      </div>
    </>
  );
}

function Bar() {
  return (
    <span className="hero-browser-bar" aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}
