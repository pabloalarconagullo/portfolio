import Image from "next/image";

import { visibleProjects } from "@content/projects";
import { site } from "@content/site";

import photo from "@/assets/pablo-alarcon.webp";

import { Pending } from "./pending";
import { Section } from "./section";

/**
 * Sobre mí: una frase de entrada, la historia en pocos párrafos, la forma de trabajar y el perfil
 * con las tecnologías. La foto es la de su perfil de freelance; sin fechas ni cifras inventadas.
 */
export function AboutSection() {
  const { statement, paragraphs, principles, toolkit } = site.about;

  return (
    <Section id="sobre-mi" theme="paper" sheet variant="label" title={site.name ? `Sobre mí: ${site.name}` : "Sobre mí"} intro={statement}>
      <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)] md:items-start lg:gap-20">
        <figure data-reveal="figure" className="relative mx-auto w-full max-w-[26rem] overflow-hidden rounded-[1.75rem] bg-night md:order-2 md:mx-0 md:justify-self-end xl:-mt-[25rem]">
          <Image
            src={photo}
            alt={site.name ? `${site.name} sentado en su puesto de trabajo, con camisa azul clara, delante de dos monitores con código.` : "Retrato en su puesto de trabajo, delante de dos monitores con código."}
            placeholder="blur"
            sizes="(min-width: 64rem) 26rem, (min-width: 48rem) 40vw, 90vw"
            className="shot h-auto w-full rounded-none"
          />
          {site.role && (
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pb-4 pt-12 text-sm text-white">
              <span className="block font-semibold">{site.name}</span>
              {site.role}
            </figcaption>
          )}
        </figure>
        <div className="flex max-w-[60ch] flex-col gap-5 text-[1.125rem] leading-relaxed text-fg-2">
          {paragraphs.length > 0 ? (
            paragraphs.map((p, i) => (
              <p key={p} data-reveal="" style={{ ["--i" as string]: i + 1 }}>
                {p}
              </p>
            ))
          ) : (
            <Pending what="tu presentación (site.about.paragraphs)" />
          )}
        </div>
      </div>

      <div className="mt-20 md:mt-28">
        <h3 className="t-h4">Mi forma de trabajar</h3>
        <ul className="mt-8 grid gap-x-12 sm:grid-cols-2">
          {principles.map((p, i) => (
            <li key={p.title} data-reveal="rule" className="border-t border-fg py-6" style={{ ["--i" as string]: i }}>
              <p className="text-[1.25rem] font-bold tracking-[-0.02em]">{p.title}</p>
              <p className="mt-2 max-w-[46ch] text-fg-2">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-16 grid gap-12 rounded-[1.75rem] bg-white p-7 md:mt-20 md:p-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 xl:p-14">
        <div>
          <h3 className="t-h4">Perfil</h3>
          <dl className="mt-6 flex flex-col">
            {[
              ["Profesión", "Graduado Social, especializado en Derecho del Trabajo y de la Seguridad Social"],
              ["Desarrollo", "Diseño y programación de principio a fin"],
              ["Plataformas", "Web, escritorio, móvil y PWA"],
              ["Base", site.location],
              ["En este portfolio", `${visibleProjects.length} proyectos`],
            ]
              .filter((row): row is [string, string] => !!row[1])
              .map(([term, value]) => (
                <div key={term} className="grid gap-1 border-t border-line py-3.5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4">
                  <dt className="t-label">{term}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
          </dl>
          {site.profiles.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-3">
              {site.profiles.map((profile) => (
                <li key={profile.href}>
                  <a href={profile.href} target="_blank" rel="noopener me" className="btn btn-ghost btn-sm">
                    {profile.label}
                    <span className="sr-only"> (se abre en otra pestaña)</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div>
          <h3 className="t-h4">Con qué trabajo</h3>
          <div className="mt-6 flex flex-col gap-6">
            {toolkit.map((group, gi) => (
              <div key={group.group}>
                <p id={`stack-${gi}`} className="t-label">
                  {group.group}
                </p>
                <ul aria-labelledby={`stack-${gi}`} className="mt-2.5 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
