import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";

import type { Project } from "@content/projects";

import { PhoneFrame } from "./phone-frame";
import { kindsText, ProjectActions, StackList } from "./project-links";

type Featured = Project & { image: NonNullable<Project["image"]> };

/**
 * Proyectos destacados en composición editorial: el primero a todo el ancho y el resto
 * alternando captura grande y texto. Cada captura es un «cartel» con el color de su propio
 * proyecto, su nombre en la franja superior y la pantalla real asomando desde abajo.
 * El texto es breve a propósito: el detalle está en el caso de estudio.
 */
export function SelectedWork({ projects }: { projects: Project[] }) {
  const items = projects.filter((p): p is Featured => !!p.image);
  const [first, ...rest] = items;
  if (!first) return null;

  return (
    <div className="flex flex-col gap-28 md:gap-40">
      <article id={first.slug} aria-labelledby={`${first.slug}-titulo`} className="scroll-mt-28">
        <ProjectStage project={first} sizes="(min-width: 92rem) 85rem, calc(100vw - 2.5rem)" wide />
        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <ProjectHead project={first} />
          <ProjectBody project={first} />
        </div>
      </article>

      {rest.map((project, i) => {
        const imageLeft = i % 2 === 0;
        return (
          <article
            key={project.slug}
            id={project.slug}
            aria-labelledby={`${project.slug}-titulo`}
            className="grid scroll-mt-28 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14"
          >
            <div className={`lg:col-span-7 ${imageLeft ? "lg:order-1" : "lg:order-2"}`}>
              <ProjectStage project={project} sizes="(min-width: 92rem) 48rem, (min-width: 64rem) 55vw, calc(100vw - 2.5rem)" />
            </div>
            <div className={`flex flex-col gap-9 lg:col-span-5 ${imageLeft ? "lg:order-2" : "lg:order-1"}`}>
              <ProjectHead project={project} />
              <ProjectBody project={project} />
            </div>
          </article>
        );
      })}
    </div>
  );
}

function ProjectStage({ project, sizes, wide = false }: { project: Featured; sizes: string; wide?: boolean }) {
  const phone = project.gallery?.find((g) => g.mobile);
  return (
    <Link
      href={`/proyectos/${project.slug}`}
      data-cursor=""
      data-reveal="figure"
      className={`stage group block ${wide ? "aspect-[4/3] sm:aspect-[16/9]" : "aspect-[4/3] sm:aspect-[16/10]"}`}
      style={{ ["--tone" as string]: project.tone }}
    >
      <span className="sr-only">{project.title}: ver caso de estudio</span>
      {/* Franja superior del cartel: nombre y tipo, en blanco sobre el color del proyecto. */}
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 z-[1] hidden items-baseline justify-between gap-6 text-white sm:flex ${
          wide ? "px-[5%] pt-[2.6%] md:px-[9%]" : "px-[6%] pt-[3.6%]"
        }`}
      >
        <span className={`t-wide font-extrabold tracking-[-0.04em] [--wdth:118] ${wide ? "text-[clamp(1.2rem,0.6rem+1.4vw,2.2rem)]" : "text-[clamp(1rem,0.7rem+0.7vw,1.4rem)]"}`}>
          {project.title}
        </span>
        <span className="text-[0.8rem] font-semibold text-white/75 md:text-[0.9rem]">{kindsText(project)}</span>
      </span>

      <div
        data-parallax="5"
        className={`absolute ${wide ? "inset-x-[5%] top-[9%] sm:top-[15%] md:inset-x-[9%]" : "inset-x-[6%] top-[9%] sm:top-[17%]"} bottom-[-20%]`}
      >
        <ViewTransition name={`captura-${project.slug}`} share="morph" default="none">
          <div className="shot transition-[translate,box-shadow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-3 group-hover:shadow-[0_0_0_1px_rgb(10_14_38/0.08),0_50px_90px_-30px_rgb(4_6_30/0.75)] motion-reduce:transition-none">
            {/* Decorativa aquí: el enlace ya se nombra por el cartel; la descripción completa está en el caso. */}
            <Image src={project.image.src} alt="" placeholder="blur" sizes={sizes} className="h-auto w-full" />
          </div>
        </ViewTransition>
      </div>

      {/* La misma app en el móvil, delante y con más profundidad de paralaje. */}
      {phone && (
        <div
          data-parallax="12"
          className={`absolute z-[2] ${wide ? "bottom-[-6%] right-[3%] w-[22%] sm:w-[15%] md:right-[5%]" : "bottom-[-8%] right-[3%] w-[24%] sm:w-[19%]"}`}
        >
          <div className="rotate-[3deg] transition-[translate,rotate] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-5 group-hover:rotate-0 motion-reduce:transition-none">
            <PhoneFrame src={phone.src} alt="" sizes={wide ? "(min-width: 40rem) 14vw, 22vw" : "(min-width: 64rem) 10vw, (min-width: 40rem) 19vw, 24vw"} />
          </div>
        </div>
      )}
      <span aria-hidden="true" className="cursor-label">
        Ver caso
      </span>
    </Link>
  );
}

function ProjectHead({ project }: { project: Featured }) {
  return (
    <div data-reveal="">
      <p className="t-label sm:hidden">{kindsText(project)}</p>
      <h3 id={`${project.slug}-titulo`} className="t-h3 mt-2 sm:mt-0">
        <Link href={`/proyectos/${project.slug}`} className="group">
          <span className="stretch-hover [--wdth:112] group-hover:text-accent">{project.title}</span>
        </Link>
      </h3>
      <p className="t-lead mt-5 max-w-[38ch]">{project.summary}</p>
    </div>
  );
}

function ProjectBody({ project }: { project: Featured }) {
  return (
    <div data-reveal="" className="flex flex-col gap-8" style={{ ["--i" as string]: 2 }}>
      <ul className="flex flex-col gap-2.5">
        {project.features.slice(0, 3).map((f) => (
          <li key={f} className="flex gap-3 text-[1.02rem]">
            <span aria-hidden="true" className="mt-[0.62em] h-px w-4 shrink-0 bg-lime" />
            {f}
          </li>
        ))}
      </ul>
      <StackList project={project} max={4} label="Tecnologías principales" />
      {project.credit && <p className="-mt-3 text-sm text-fg-2">{project.credit}</p>}
      <ProjectActions project={project} showRequest={false} />
    </div>
  );
}
