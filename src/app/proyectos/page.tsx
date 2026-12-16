import type { Metadata } from "next";

import { visibleProjects } from "@content/projects";
import { ProjectIndex } from "@/components/project-index";
import { PageTransition } from "@/components/page-transition";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Webs, aplicaciones a medida, software de escritorio, apps móviles y herramientas internas: todos los proyectos, con filtro por tipo.",
  alternates: { canonical: "/proyectos" },
};

export default function ProjectsPage() {
  const rows = visibleProjects.map(({ slug, title, summary, kinds, image }) => ({
    slug,
    title,
    summary,
    kinds,
    image: image && { src: image.src.src, width: image.src.width, height: image.src.height },
  }));

  return (
    <PageTransition>
      <header className="theme-night pb-24 pt-[calc(var(--header-h)+3rem)] md:pb-32 md:pt-[calc(var(--header-h)+4.5rem)]">
        <div className="shell grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end">
          <h1 className="t-h2 max-w-[12ch]">Todos los proyectos</h1>
          <p className="t-lead max-w-[40ch] lg:justify-self-end">
            {visibleProjects.length} proyectos reales. Cada uno tiene su caso de estudio con lo que hace y cómo está construido.
          </p>
        </div>
      </header>
      <div className="theme-paper sheet pb-24 pt-14 md:pt-20">
        <div className="shell">
          <ProjectIndex projects={rows} headingLevel={2} />
        </div>
      </div>
    </PageTransition>
  );
}
