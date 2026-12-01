import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";

import type { Project } from "@content/projects";

import { kindsText, ProjectActions, StackList } from "./project-links";

type Featured = Project & { image: NonNullable<Project["image"]> };

/**
 * Proyectos destacados en composición editorial: el primero a todo el ancho y el resto
 * alternando captura grande y texto, con alturas desplazadas. Cada captura va sobre el color
 * de su propio proyecto y lleva al caso de estudio.
 */
export function SelectedWork({ projects }: { projects: Project[] }) {
  const items = projects.filter((p): p is Featured => !!p.image);
  const [first, ...rest] = items;
  if (!first) return null;

  return (
    <div className="flex flex-col gap-24 md:gap-36">
      <article aria-labelledby={`${first.slug}-titulo`}>
        <ProjectStage project={first} sizes="(min-width: 92rem) 85rem, calc(100vw - 2.5rem)" wide />
        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
          <ProjectHead project={first} />
          <ProjectBody project={first} />
        </div>
      </article>

      {rest.map((project, i) => {
        const imageLeft = i % 2 === 0;
        return (
          <article
            key={project.slug}
            aria-labelledby={`${project.slug}-titulo`}
            className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12"
          >
            <div className={`lg:col-span-7 ${imageLeft ? "lg:order-1" : "lg:order-2"}`}>
              <ProjectStage project={project} sizes="(min-width: 92rem) 48rem, (min-width: 64rem) 55vw, calc(100vw - 2.5rem)" />
            </div>
            <div
              className={`flex flex-col gap-8 lg:col-span-5 ${
                imageLeft ? "lg:order-2 lg:pl-4" : "lg:order-1 lg:pr-4"
              } ${i % 3 === 1 ? "lg:-mt-24" : i % 3 === 2 ? "lg:mt-24" : ""}`}
            >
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
  return (
    <Link
      href={`/proyectos/${project.slug}`}
      data-cursor=""
      data-reveal="figure"
      aria-label={`Ver el caso de estudio de ${project.title}`}
      className={`stage group block ${wide ? "aspect-[4/3] sm:aspect-[16/9]" : "aspect-[4/3] sm:aspect-[16/10]"}`}
      style={{ ["--tone" as string]: project.tone }}
    >
      <div
        data-parallax="5"
        className={`absolute ${wide ? "inset-x-[5%] top-[9%] sm:top-[14%] md:inset-x-[9%]" : "inset-x-[6%] top-[9%] sm:top-[14%]"} bottom-[-20%]`}
      >
        <ViewTransition name={`captura-${project.slug}`} share="morph" default="none">
          <div className="shot transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 motion-reduce:transition-none">
            <Image src={project.image.src} alt={project.image.alt} placeholder="blur" sizes={sizes} className="h-auto w-full" />
          </div>
        </ViewTransition>
      </div>
      <span aria-hidden="true" className="cursor-label">
        Ver caso
      </span>
    </Link>
  );
}

function ProjectHead({ project }: { project: Featured }) {
  return (
    <div data-reveal="">
      <p className="t-label">{kindsText(project)}</p>
      <h3 id={`${project.slug}-titulo`} className="t-h3 mt-3">
        <Link href={`/proyectos/${project.slug}`} className="group">
          <span className="stretch-hover [--wdth:112] group-hover:text-accent">{project.title}</span>
        </Link>
      </h3>
      <p className="t-lead mt-5 max-w-[40ch]">{project.summary}</p>
    </div>
  );
}

function ProjectBody({ project }: { project: Featured }) {
  return (
    <div data-reveal="" className="flex flex-col gap-7" style={{ ["--i" as string]: 2 }}>
      <p className="max-w-[56ch] text-fg-2">{project.problem}</p>
      <ul className="flex flex-col border-t border-line">
        {project.features.slice(0, 3).map((f) => (
          <li key={f} className="flex gap-3 border-b border-line py-3">
            <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-lime" />
            {f}
          </li>
        ))}
      </ul>
      <StackList project={project} max={4} label="Tecnologías principales" />
      {project.credit && <p className="text-sm text-fg-2">{project.credit}</p>}
      <ProjectActions project={project} showRequest={false} />
    </div>
  );
}
