import Link from "next/link";

import { getProject, type Project } from "@content/projects";
import { site } from "@content/site";

import { HeroWork } from "./hero-work";
import { kindsText } from "./project-links";

/**
 * Primera pantalla. Un solo gesto: al cargar, el titular abre su anchura de estrecha a la suya
 * (eje «wdth» de Archivo), como el «Hablemos» del pie al final de la página. Todo lo demás llega
 * quieto. A la derecha, trabajo real: la captura cambia al recorrer la lista con el ratón o el
 * teclado.
 */
export function Hero() {
  const work = site.hero.work
    .map((slug) => getProject(slug))
    .filter((p): p is Project & { image: NonNullable<Project["image"]> } => !!p?.image && p.visible)
    .map((p) => ({ slug: p.slug, title: p.title, kinds: kindsText(p), image: p.image.src }));

  return (
    <section aria-labelledby="hero-titulo" className="hero theme-night lg:flex lg:min-h-svh lg:items-center">
      <div className="shell grid w-full gap-14 pb-20 pt-[calc(var(--header-h)+3.5rem)] md:pb-28 lg:grid-cols-12 lg:gap-x-8 lg:pt-[calc(var(--header-h)+5rem)]">
        <div className="lg:col-span-7">
          <p className="t-label">
            {site.availability ?? site.role}
            {site.location && ` en ${site.location}`}
          </p>

          <h1 id="hero-titulo" className="hero-title t-display mt-7 lg:text-[clamp(2.6rem,0.6rem+4vw,5.2rem)]">
            {site.name && <span className="sr-only">{site.name}: </span>}
            <span className="sr-only">{site.hero.headline}</span>
            <span aria-hidden="true">
              {site.hero.headlineLines.map((line) => (
                <span key={line} className="lg:block lg:whitespace-nowrap">
                  {line}{" "}
                </span>
              ))}
            </span>
          </h1>

          <p className="t-lead mt-9 max-w-[40ch]">{site.hero.intro}</p>

          <div data-hide-mobile-cta="" className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href="/contacto" className="btn btn-lime">
              Empezar un proyecto
            </Link>
            <Link href="/negocios#ejemplos" className="link-line py-2 font-semibold">
              ¿Tienes un negocio? Ver ejemplos
            </Link>
          </div>
        </div>

        {work.length > 0 && (
          <div className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <HeroWork items={work} />
          </div>
        )}
      </div>
    </section>
  );
}
