"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

import type { Service } from "@content/services";

export type ServiceView = Omit<Service, "examples"> & {
  examples: { slug: string; title: string }[];
  image: { src: StaticImageData; alt: string; title: string; slug: string } | null;
};

/**
 * Servicios. En escritorio, pestañas verticales con el detalle al lado (flechas para moverse);
 * en pantallas pequeñas, un acordeón con el mismo contenido.
 */
export function ServicesExplorer({ services }: { services: ServiceView[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = services[active];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const last = services.length - 1;
    const next =
      e.key === "ArrowDown" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowUp" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <>
      {/* Escritorio */}
      <div className="hidden gap-14 lg:grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] xl:gap-20">
        <div role="tablist" aria-label="Servicios" aria-orientation="vertical" className="flex flex-col border-t border-line">
          {services.map((s, i) => {
            const selected = i === active;
            return (
              <button
                key={s.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                id={`servicio-tab-${s.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls="servicio-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={`group relative flex min-h-16 items-center justify-between gap-4 border-b border-line py-4 pl-6 text-left text-[clamp(1.2rem,0.9rem+0.8vw,1.6rem)] font-bold leading-tight tracking-[-0.03em] transition-colors ${
                  selected ? "text-fg" : "text-fg-2 hover:text-fg"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-1/2 h-[55%] w-1.5 -translate-y-1/2 rounded-full bg-volt transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    selected ? "scale-y-100" : "scale-y-0"
                  }`}
                />
                <span className="stretch-hover [--wdth:100] group-aria-selected:[--wdth:112]">{s.title}</span>
              </button>
            );
          })}
        </div>

        <div
          id="servicio-panel"
          role="tabpanel"
          aria-labelledby={`servicio-tab-${current.id}`}
          tabIndex={0}
          className="self-start lg:sticky lg:top-[calc(var(--header-h)+2rem)]"
        >
          <div key={current.id} className="panel-swap rounded-[1.75rem] bg-paper p-8 xl:p-12">
            <ServiceDetail service={current} />
          </div>
        </div>
      </div>

      {/* Móvil y tableta */}
      <div className="border-t border-line lg:hidden">
        {services.map((s, i) => (
          <details key={s.id} name="servicios" open={i === 0} className="group border-b border-line">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-5 text-[1.35rem] font-bold leading-tight tracking-[-0.03em] [&::-webkit-details-marker]:hidden">
              {s.title}
              <span
                aria-hidden="true"
                className="grid size-9 shrink-0 place-items-center rounded-full border border-line-strong transition-transform duration-300 group-open:rotate-45"
              >
                <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M6 1v10M1 6h10" />
                </svg>
              </span>
            </summary>
            <div className="pb-8">
              <ServiceDetail service={s} compact />
            </div>
          </details>
        ))}
      </div>
    </>
  );
}

function ServiceDetail({ service, compact = false }: { service: ServiceView; compact?: boolean }) {
  return (
    <div className="flex flex-col gap-8">
      {!compact && service.image && (
        <div aria-hidden="true" className="-mx-8 -mt-8 overflow-hidden rounded-t-[1.75rem] bg-night px-8 pt-8 xl:-mx-12 xl:-mt-12 xl:px-12 xl:pt-10">
          <Image
            src={service.image.src}
            alt=""
            sizes="36rem"
            className="-mb-[18%] aspect-[16/10] w-full rounded-t-lg object-cover object-top shadow-[0_-10px_40px_-10px_rgb(0_0_0/0.5)]"
          />
        </div>
      )}
      <p className={`${compact ? "text-[1.2rem]" : "text-[clamp(1.4rem,1.1rem+0.8vw,1.9rem)]"} font-semibold leading-[1.25] tracking-[-0.02em]`}>
        {service.problem}
      </p>

      <dl className="grid gap-6 sm:grid-cols-2">
        <div>
          <dt className="t-label">Para quién</dt>
          <dd className="mt-1.5">{service.audience}</dd>
        </div>
        <div>
          <dt className="t-label">Qué aporta</dt>
          <dd className="mt-1.5">{service.value}</dd>
        </div>
      </dl>

      <div>
        <p className="t-label">Qué puedo desarrollar</p>
        <ul className="mt-3 flex flex-col gap-2">
          {service.builds.map((b) => (
            <li key={b} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-volt" />
              {b}
            </li>
          ))}
        </ul>
      </div>

      {service.examples.length > 0 && (
        <div className={`grid items-center gap-5 border-t border-line pt-6 ${compact ? "sm:grid-cols-[auto_minmax(0,1fr)]" : ""}`}>
          {compact && service.image && (
            <div aria-hidden="true">
              <Image
                src={service.image.src}
                alt=""
                sizes="10rem"
                className="aspect-[16/10] w-40 rounded-lg object-cover object-top shadow-[0_14px_30px_-14px_rgb(8_11_31/0.5)]"
              />
            </div>
          )}
          <p>
            <span className="t-label block">{service.examples.length > 1 ? "Lo demuestran" : "Lo demuestra"}</span>
            {service.examples.map((p, i) => (
              <span key={p.slug}>
                {i > 0 && (i === service.examples.length - 1 ? " y " : ", ")}
                <Link href={`/proyectos/${p.slug}`} className="link-line font-semibold">
                  {p.title}
                </Link>
              </span>
            ))}
          </p>
        </div>
      )}
    </div>
  );
}
