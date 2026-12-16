import Link from "next/link";

import { kindLabels } from "@content/project-kinds";
import type { Project } from "@content/projects";

export function kindsText(project: Project) {
  return project.kinds.map((k) => kindLabels[k]).join(", ");
}

/** Acciones de un proyecto: ver el caso (opcional), enlaces públicos y pedir algo parecido. */
export function ProjectActions({
  project,
  showCase = true,
  showRequest = true,
}: {
  project: Project;
  showCase?: boolean;
  showRequest?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {showCase && (
        <Link href={`/proyectos/${project.slug}`} className="btn btn-ghost btn-sm">
          Ver caso de estudio
          <span className="sr-only">: {project.title}</span>
        </Link>
      )}
      {project.links.map((link) => (
        <a key={link.href} href={link.href} target="_blank" rel="noopener" className="group btn btn-ghost btn-sm">
          {link.label}
          <span className="sr-only"> {project.title} (se abre en otra pestaña)</span>
          <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M3.5 2.5h6v6M9.5 2.5 2.5 9.5" />
          </svg>
        </a>
      ))}
      {showRequest && (
        <Link href={`/contacto?proyecto=${project.slug}`} className="link-line ml-1 font-semibold">
          Quiero algo así
        </Link>
      )}
    </div>
  );
}

/** Tecnologías como píldoras. `max` limita cuántas se muestran (el resto, en el caso de estudio). */
export function StackList({ project, max, label = "Construido con" }: { project: Project; max?: number; label?: string }) {
  const shown = max ? project.stack.slice(0, max) : project.stack;
  const hidden = project.stack.length - shown.length;
  return (
    <div>
      {/* Etiqueta de la lista, no un encabezado: aparece bajo h1 y bajo h3 según la página. */}
      <p id={`${project.slug}-stack`} className="t-label">
        {label}
      </p>
      <ul aria-labelledby={`${project.slug}-stack`} className="mt-3 flex flex-wrap gap-1.5">
        {shown.map((tech) => (
          <li key={tech} className="chip">
            {tech}
          </li>
        ))}
        {hidden > 0 && <li className="chip border-dashed text-fg-2">y {hidden} más</li>}
      </ul>
    </div>
  );
}
