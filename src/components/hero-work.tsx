"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useState } from "react";

type Item = { slug: string; title: string; kinds: string; image: StaticImageData };

/**
 * Captura + índice de trabajos. Al pasar el ratón o el foco por una fila, su captura sustituye a
 * la anterior con un fundido corto: el movimiento responde a lo que hace la persona y enseña qué
 * ha cambiado. Las capturas están apiladas para que el cambio sea instantáneo.
 */
export function HeroWork({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);

  return (
    <figure>
      <div className="hero-shot relative aspect-[16/10] overflow-hidden rounded-[0.6rem] bg-night-2">
        {items.map((item, i) => (
          <Image
            key={item.slug}
            src={item.image}
            alt=""
            placeholder="blur"
            sizes="(min-width: 64rem) 36vw, calc(100vw - 2.5rem)"
            preload={i === 0}
            data-active={i === active ? "" : undefined}
            className="hero-shot-img absolute inset-0 h-full w-full object-cover object-top"
          />
        ))}
      </div>
      <figcaption className="sr-only">Trabajos recientes</figcaption>
      <ul className="mt-6 border-t border-line">
        {items.map((item, i) => (
          <li key={item.slug} className="border-b border-line">
            <Link
              href={`/proyectos/${item.slug}`}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              data-active={i === active ? "" : undefined}
              className="hero-row flex items-baseline justify-between gap-6 py-3.5"
            >
              <span className="font-semibold">{item.title}</span>
              <span className="text-[0.9rem] text-fg-2">{item.kinds}</span>
            </Link>
          </li>
        ))}
      </ul>
    </figure>
  );
}
