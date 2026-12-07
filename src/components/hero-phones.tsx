"use client";

import Image from "next/image";
import { useState } from "react";

export type HeroPhone = { slug: string; short: string; name: string };

const src = (slug: string) => `/ejemplos/capturas/${slug}.webp`;

/**
 * Primera pantalla de /negocios: las webs de ejemplo en un móvil.
 *
 * - Escritorio: un solo móvil y, debajo, un botón por sector. Pulsar uno cambia la captura con
 *   un fundido corto; es el único movimiento y lo provoca quien visita.
 * - Móvil: una tira deslizable con los cuatro, para que se vean sin bajar.
 *
 * Cada captura enlaza con su web de ejemplo.
 */
export function HeroPhones({ items }: { items: HeroPhone[] }) {
  const [current, setCurrent] = useState(0);
  const active = items[current];
  if (!active) return null;

  return (
    <>
      <ul className="hero-phones-strip -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 md:-mx-10 md:scroll-px-10 md:px-10 lg:hidden">
        {items.map((item, i) => (
          <li key={item.slug} className="w-[38%] shrink-0 snap-start sm:w-[24%]">
            <a href={`/ejemplos/${item.slug}`} className="block">
              <span className="hero-phone-frame block">
                <Image
                  src={src(item.slug)}
                  alt={`Web de ejemplo de ${item.name}`}
                  width={780}
                  height={1688}
                  sizes="(min-width: 40rem) 24vw, 38vw"
                  priority={i < 2}
                  className="aspect-[780/1180] w-full object-cover object-top"
                />
              </span>
              <span className="mt-2 block text-[0.9rem] text-fg-2">{item.short}</span>
            </a>
          </li>
        ))}
      </ul>

      <div className="hidden lg:block">
        <a
          href={`/ejemplos/${active.slug}`}
          className="hero-phone hero-phone-frame relative mx-auto block w-[min(19rem,100%)]"
        >
          <span className="sr-only">Abrir la web de ejemplo de {active.name}</span>
          {items.map((item, i) => (
            <Image
              key={item.slug}
              src={src(item.slug)}
              alt=""
              width={780}
              height={1688}
              sizes="19rem"
              priority={i === 0}
              data-active={i === current ? "" : undefined}
              className={`hero-phone-img aspect-[780/1400] w-full object-cover object-top ${i === 0 ? "relative" : "absolute inset-0"}`}
            />
          ))}
        </a>
        <div role="group" aria-label="Elegir un sector" className="mt-6 flex flex-wrap justify-center gap-2">
          {items.map((item, i) => (
            <button
              key={item.slug}
              type="button"
              aria-pressed={i === current}
              onClick={() => setCurrent(i)}
              className="hero-phone-tab"
            >
              {item.short}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
