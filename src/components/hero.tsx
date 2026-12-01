import Image from "next/image";
import Link from "next/link";

import { featuredProjects, type Project } from "@content/projects";
import { site } from "@content/site";

import { HeroStage } from "./hero-stage";
import { kindsText } from "./project-links";

/** Composición de las ventanas: posición, tamaño, inclinación y profundidad del paralaje. */
const layout = [
  { slug: "trading-simulator-pro", className: "right-0 top-0 w-[74%]", tilt: "2deg", depth: 0.5, delay: 450 },
  { slug: "a-pie-de-tierra", className: "left-0 top-[30%] w-[66%]", tilt: "-3deg", depth: 1.1, delay: 600 },
  { slug: "pdf-studio", className: "right-[3%] top-[56%] w-[58%]", tilt: "1.5deg", depth: 1.8, delay: 750 },
];

/**
 * Primera pantalla. El titular llega impreso (es el elemento principal y no se retrasa); a su
 * lado, tres ventanas con capturas reales que se mueven con el cursor, y abajo el nombre a todo
 * el ancho, que sube desde detrás de su máscara.
 */
export function Hero() {
  const windows = layout
    .map((w) => ({ ...w, project: featuredProjects.find((p) => p.slug === w.slug) }))
    .filter((w): w is typeof w & { project: Project & { image: NonNullable<Project["image"]> } } => !!w.project?.image);

  return (
    <HeroStage>
      <div className="shell relative z-10 grid gap-14 pb-10 pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+3.5rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-center lg:gap-10 lg:pb-8">
        <div>
          <p className="hero-fade t-label flex items-center gap-3 text-fg" style={{ ["--d" as string]: "100ms" }}>
            <span aria-hidden="true" className="status-dot shrink-0" />
            <span>
              {site.availability ?? site.role}
              {site.location && <span className="text-fg-2"> en {site.location}</span>}
            </span>
          </p>

          <h1 id="hero-titulo" className="t-display mt-6 max-w-[16ch] lg:text-[clamp(2.6rem,0.9rem+3.6vw,5rem)]">
            {site.name && <span className="sr-only">{site.name}: </span>}
            {site.hero.headline}
          </h1>

          <p className="hero-fade t-lead mt-6 max-w-[42ch]" style={{ ["--d" as string]: "200ms" }}>
            {site.hero.intro}
          </p>

          <div
            data-hide-mobile-cta=""
            className="hero-fade mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            style={{ ["--d" as string]: "300ms" }}
          >
            <span data-magnetic="" className="inline-block">
              <Link href="/contacto" className="btn btn-lime w-full sm:w-auto">
                Empezar un proyecto
              </Link>
            </span>
            <span data-magnetic="" className="inline-block">
              <Link href="/#proyectos" className="btn btn-ghost w-full sm:w-auto">
                Ver trabajos
              </Link>
            </span>
          </div>
        </div>

        {windows.length > 0 && (
          <div className="relative mx-auto aspect-[10/9] w-full max-w-[40rem] sm:aspect-[5/4] lg:aspect-[6/5]">
            {windows.map(({ project, className, tilt, depth, delay }, i) => (
              <div
                key={project.slug}
                className={`hero-window absolute ${className}`}
                style={{ ["--depth" as string]: depth, ["--tilt" as string]: tilt, zIndex: i + 1 }}
              >
                <Link
                  href={`/proyectos/${project.slug}`}
                  className="hero-window-in hero-window-frame block"
                  style={{ ["--d" as string]: `${delay}ms`, ["--from-tilt" as string]: tilt }}
                >
                  <span className="flex items-center justify-between gap-3 border-b border-white/10 px-3 py-2 text-[0.72rem] leading-none text-white/80 sm:text-[0.8rem]">
                    <span className="truncate font-semibold text-white">{project.title}</span>
                    <span className="hidden shrink-0 xl:inline">{kindsText(project)}</span>
                  </span>
                  <Image
                    src={project.image.src}
                    alt={`Captura de ${project.title}`}
                    sizes="(min-width: 64rem) 30rem, 70vw"
                    preload={i === 0}
                    loading={i === 0 ? undefined : "eager"}
                    className="aspect-[16/10] h-auto w-full object-cover object-top"
                  />
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      {site.name && (
        <div aria-hidden="true" className="relative z-0 overflow-hidden pb-[1.5vw] lg:-mt-[1.5vw]">
          <p className="hero-rise t-mega text-center text-[22vw] md:text-[11.4vw]" style={{ ["--d" as string]: "150ms" }}>
            {site.name.split(" ").map((word, i) => (
              <span key={word} className="block md:inline">
                {i > 0 && <span className="hidden md:inline"> </span>}
                {word}
              </span>
            ))}
          </p>
        </div>
      )}
    </HeroStage>
  );
}
