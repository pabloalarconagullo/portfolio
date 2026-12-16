"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";

import { kindLabels, type ProjectKind } from "@content/project-kinds";

/** Solo lo que pinta la lista: el caso completo se queda en el servidor. */
export type ProjectRow = {
  slug: string;
  title: string;
  summary: string;
  kinds: ProjectKind[];
  image?: { src: string; width: number; height: number };
};

type Filter = ProjectKind | "todos";

/**
 * Índice de proyectos como lista tipográfica con filtro por tipo.
 * Con ratón, la captura del proyecto aparece flotando junto al cursor; en pantallas pequeñas
 * cada fila lleva su miniatura.
 */
export function ProjectIndex({ projects, headingLevel = 3 }: { projects: ProjectRow[]; headingLevel?: 2 | 3 | 4 }) {
  const [filter, setFilter] = useState<Filter>("todos");
  const [hovered, setHovered] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const kinds = useMemo(() => {
    const counts = new Map<ProjectKind, number>();
    for (const p of projects) for (const k of p.kinds) counts.set(k, (counts.get(k) ?? 0) + 1);
    return (Object.keys(kindLabels) as ProjectKind[])
      .filter((k) => counts.has(k))
      .map((k) => ({ kind: k, count: counts.get(k) ?? 0 }));
  }, [projects]);

  const shown = filter === "todos" ? projects : projects.filter((p) => p.kinds.includes(filter));
  const Title = `h${headingLevel}` as const;

  const follow = (e: React.PointerEvent) => {
    const el = listRef.current;
    if (!el || e.pointerType !== "mouse") return;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--fx", `${e.clientX - r.left}px`);
      el.style.setProperty("--fy", `${e.clientY - r.top}px`);
    });
  };

  return (
    <div>
      <div role="group" aria-label="Filtrar proyectos por tipo" className="flex flex-wrap gap-2">
        {[{ kind: "todos" as const, count: projects.length }, ...kinds].map(({ kind, count }) => {
          const pressed = filter === kind;
          return (
            <button
              key={kind}
              type="button"
              aria-pressed={pressed}
              onClick={() => setFilter(kind)}
              className={`min-h-11 rounded-full border px-4 py-1.5 text-[0.95rem] font-medium transition-colors ${
                pressed ? "border-fg bg-fg text-[var(--bg)]" : "border-line-strong hover:border-fg"
              }`}
            >
              {kind === "todos" ? "Todos" : kindLabels[kind]} <span className="num text-[0.8em] opacity-70">{count}</span>
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        {shown.length === 1 ? "1 proyecto" : `${shown.length} proyectos`}
      </p>

      <div ref={listRef} onPointerMove={follow} className="relative mt-10 [overflow-x:clip]">
        <ul className="border-t border-line">
          {shown.map((project) => (
            <li key={project.slug} className="border-b border-line">
              <Link
                href={`/proyectos/${project.slug}`}
                onMouseEnter={() => setHovered(project.slug)}
                onMouseLeave={() => setHovered(null)}
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-2 py-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_auto] md:gap-x-10 md:py-8"
              >
                <Title className="text-[clamp(1.45rem,1.05rem+1.3vw,2.4rem)] font-extrabold leading-[1.02] tracking-[-0.035em]">
                  <span className="stretch-hover [--wdth:104] group-hover:text-accent group-focus-visible:text-accent">
                    {project.title}
                  </span>
                </Title>
                {project.image ? (
                  <Image
                    src={project.image.src}
                    width={project.image.width}
                    height={project.image.height}
                    alt=""
                    sizes="6rem"
                    className="row-span-2 aspect-[4/3] w-20 rounded-md object-cover object-top sm:w-24 md:order-3 md:row-span-1 lg:hidden"
                  />
                ) : (
                  <span aria-hidden="true" className="row-span-2 md:order-3 md:row-span-1 lg:hidden" />
                )}
                <span className="col-start-1 text-fg-2 md:col-start-2 md:row-start-1">
                  {project.summary}
                  <span className="mt-1.5 block text-sm font-semibold text-fg">
                    {project.kinds.map((k) => kindLabels[k]).join(", ")}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="hidden size-11 shrink-0 place-items-center rounded-full border border-line-strong transition-colors group-hover:border-lime group-hover:bg-lime group-hover:text-ink lg:order-3 lg:grid"
                >
                  <svg viewBox="0 0 12 12" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M3.5 2.5h6v6M9.5 2.5 2.5 9.5" />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Vista previa flotante: todas cargadas y apiladas, solo cambia cuál se ve. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-10 hidden w-[19rem] [translate:calc(var(--fx,0px)+1.5rem)_calc(var(--fy,0px)-50%)] lg:block xl:w-[22rem]"
        >
          <div className="grid">
            {projects.map((p) =>
              p.image ? (
                <Image
                  key={p.slug}
                  src={p.image.src}
                  width={p.image.width}
                  height={p.image.height}
                  alt=""
                  sizes="22rem"
                  className={`col-start-1 row-start-1 aspect-[16/10] w-full rounded-xl object-cover object-top shadow-[0_30px_60px_-20px_rgb(8_11_31/0.55)] transition-[opacity,scale,rotate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                    hovered === p.slug ? "rotate-[-2deg] scale-100 opacity-100" : "rotate-0 scale-90 opacity-0"
                  }`}
                />
              ) : null,
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
