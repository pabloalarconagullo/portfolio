"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { flushSync } from "react-dom";

import { showcaseCategories, type ShowcaseCategory, type ShowcaseItem } from "@content/showcase-categories";

type Filter = ShowcaseCategory | "todas";

const PAGE = 9;
/** En el móvil se enseñan menos de entrada: la portada ya es larga. */
const PAGE_MOBILE = 6;

/**
 * Escaparate: todas las webs y aplicaciones con un filtro por tipo.
 *
 * Al cambiar de filtro, las fichas se recolocan con una transición de vista (View Transitions):
 * cada una se desliza a su nuevo sitio en lugar de saltar. Sin soporte o con «reducir
 * movimiento», el cambio es inmediato. Se enseñan nueve y el resto con «Ver todas».
 */
export function Showcase({ items }: { items: ShowcaseItem[] }) {
  const [filter, setFilter] = useState<Filter>("todas");
  const [expanded, setExpanded] = useState(false);

  const filtered = filter === "todas" ? items : items.filter((i) => i.category === filter);
  const shown = expanded ? filtered : filtered.slice(0, PAGE);
  const collapsed = !expanded && filtered.length > PAGE;
  const count = (f: Filter) => (f === "todas" ? items.length : items.filter((i) => i.category === f).length);

  const change = (update: () => void) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) return update();
    document.startViewTransition(() => flushSync(update));
  };

  const filters: { id: Filter; label: string }[] = [{ id: "todas", label: "Todas" }, ...showcaseCategories];

  return (
    <div>
      <div role="group" aria-label="Filtrar por tipo" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:p-0">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() =>
              change(() => {
                setFilter(f.id);
                setExpanded(false);
              })
            }
            className="showcase-filter shrink-0 whitespace-nowrap"
          >
            {f.label} <span className="num">{count(f.id)}</span>
          </button>
        ))}
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3" aria-live="polite">
        {shown.map((item, i) => (
          <li key={item.id} className={collapsed && i >= PAGE_MOBILE ? "max-sm:hidden" : undefined} style={{ viewTransitionName: `ficha-${item.id}` }}>
            <Link href={item.href} className="showcase-card group block">
              <span className="block overflow-hidden rounded-[0.6rem] ring-1 ring-line">
                <Image
                  src={item.image.src}
                  width={item.image.width}
                  height={item.image.height}
                  alt={item.alt}
                  sizes="(min-width: 64rem) 30vw, 45vw"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
                />
              </span>
              <span className="mt-3 block text-[0.8rem] font-semibold text-fg-2 sm:mt-4 sm:text-[0.9rem]">
                {showcaseCategories.find((c) => c.id === item.category)?.label}
              </span>
              <span className="mt-1 block font-bold leading-snug group-hover:underline sm:text-[1.2rem]">{item.title}</span>
              <span className="mt-1.5 line-clamp-2 hidden text-fg-2 sm:block">{item.summary}</span>
            </Link>
          </li>
        ))}
      </ul>

      {filtered.length > PAGE && (
        <div className="mt-12">
          <button type="button" className="btn btn-ghost" aria-expanded={expanded} onClick={() => change(() => setExpanded((v) => !v))}>
            {expanded ? "Ver menos" : `Ver las ${filtered.length}`}
          </button>
        </div>
      )}
    </div>
  );
}
