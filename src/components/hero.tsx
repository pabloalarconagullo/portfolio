import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

import { homeHero } from "@content/home";
import { getProject } from "@content/projects";
import { site } from "@content/site";

/**
 * Primera pantalla de la portada, al estilo de las webs de agencia: a la izquierda el titular
 * grande (las dos últimas líneas en el color de acento); a la derecha qué hago, los botones y dos
 * garantías; debajo, una fila de tres webs en pantallas que se sale por los lados y por abajo.
 *
 * Un solo gesto al cargar: el titular abre su anchura y las pantallas suben una tras otra.
 * Con «reducir movimiento», todo llega quieto.
 */
export function Hero() {
  const phone = site.channels.find((c) => c.href.startsWith("tel:"));
  const headline = homeHero.lines.join(" ");
  type Screen = { key: string; src: StaticImageData | string; label: string };
  const screens = homeHero.screens.flatMap((s): Screen[] => {
    if ("src" in s) return [{ key: s.label, src: s.src, label: s.label }];
    const p = getProject(s.project);
    return p?.image ? [{ key: s.label, src: p.image.src, label: s.label }] : [];
  });

  return (
    <section aria-labelledby="hero-titulo" className="hero theme-night overflow-hidden">
      <div className="shell grid gap-10 pt-[calc(var(--header-h)+2.5rem)] lg:grid-cols-12 lg:gap-x-8 lg:pt-[calc(var(--header-h)+4rem)]">
        <div className="lg:col-span-7">
          <p className="t-label">{homeHero.label}</p>
          <h1 id="hero-titulo" className="hero-title t-display mt-6 lg:text-[clamp(2.6rem,0.4rem+4vw,5rem)]">
            <span className="sr-only">{headline}</span>
            <span aria-hidden="true">
              {homeHero.lines.map((line, i) => (
                <span key={line} className={`lg:block lg:whitespace-nowrap ${i >= homeHero.accentFrom ? "text-lime" : ""}`}>
                  {line}{" "}
                </span>
              ))}
            </span>
          </h1>
        </div>

        <div className="lg:col-span-5 lg:self-end lg:pb-3">
          <p className="t-lead max-w-[40ch] text-fg">{homeHero.intro}</p>
          <div data-hide-mobile-cta="" className="mt-8 flex flex-wrap gap-3">
            {phone && (
              <a href={phone.href} className="btn btn-lime">
                Llámame · {phone.value}
              </a>
            )}
            <Link href="/#contacto" className="btn btn-ghost">
              Pide presupuesto gratis
            </Link>
          </div>
          <p className="mt-4 flex flex-wrap gap-x-6">
            <Link href="/#precios" className="link-line py-2 font-semibold">
              Ver precios
            </Link>
            <Link href="/#proyectos" className="link-line py-2 font-semibold">
              Ver trabajos y ejemplos
            </Link>
          </p>
          <ul className="mt-5 flex flex-col gap-1.5 text-[0.95rem] text-fg-2">
            {homeHero.checks.map((c) => (
              <li key={c} className="flex gap-2.5">
                <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-[0.3em] size-4 shrink-0 text-lime" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m3 8.5 3.2 3L13 4.5" />
                </svg>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Tres webs reales o de ejemplo en pantallas; decorativas (están enlazadas más abajo). */}
      <div className="hero-screens" aria-hidden="true">
        {screens.map((s, i) => (
          <figure key={s.key} className={`hero-screen ${i === 1 ? "hero-screen-main" : ""}`}>
            <span className="hero-browser-bar">
              <i />
              <i />
              <i />
            </span>
            <Image src={s.src} alt="" {...(typeof s.src === "string" ? { width: 1200, height: 750 } : {})} sizes={i === 1 ? "(min-width: 64rem) 40vw, 90vw" : "30vw"} priority={i === 1} className="block h-auto w-full" />
            <figcaption>{s.label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
