import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition, type ReactNode } from "react";

import { getProject, visibleProjects } from "@content/projects";
import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { ProjectGallery } from "@/components/project-gallery";
import { kindsText, ProjectActions } from "@/components/project-links";
import { absolute, baseUrl, metaDescription } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return visibleProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/proyectos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const description = metaDescription([project.summary, project.problem]);
  return {
    title: `${project.title}: caso de estudio`,
    description,
    alternates: { canonical: `/proyectos/${project.slug}` },
    openGraph: {
      type: "article",
      title: project.title,
      description,
      url: `/proyectos/${project.slug}`,
      ...(project.image && { images: [{ url: project.image.src.src, alt: project.image.alt }] }),
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/proyectos/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = visibleProjects.indexOf(project);
  const next = visibleProjects[(index + 1) % visibleProjects.length];
  const placedNotes = project.notes.filter((n) => n.at);
  const live = project.links[0];

  return (
    <PageTransition>
    <article>
      <div className="read-progress" aria-hidden="true" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CreativeWork",
              name: project.title,
              headline: `${project.title}: caso de estudio`,
              description: project.summary,
              url: absolute(`/proyectos/${project.slug}`),
              inLanguage: "es",
              keywords: project.stack.join(", "),
              ...(project.image && { image: absolute(project.image.src.src) }),
              author: { "@id": `${baseUrl}/#persona` },
              ...(live && { about: { "@type": "WebSite", name: project.title, url: live.href } }),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Inicio", item: absolute("/") },
                { "@type": "ListItem", position: 2, name: "Proyectos", item: absolute("/proyectos") },
                { "@type": "ListItem", position: 3, name: project.title, item: absolute(`/proyectos/${project.slug}`) },
              ],
            },
          ],
        }}
      />

      <header className="theme-night pb-16 pt-[calc(var(--header-h)+3rem)] md:pb-24 md:pt-[calc(var(--header-h)+4.5rem)]">
        <div className="shell">
          <nav aria-label="Ruta" className="mb-10 text-[0.95rem] text-fg-2">
            <Link href="/proyectos" className="link-line">
              Proyectos
            </Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page" className="text-fg">
              {project.title}
            </span>
          </nav>
          <p className="t-label">Caso de estudio. {kindsText(project)}</p>
          <h1 className="t-h2 mt-4 max-w-[16ch]">{project.title}</h1>
          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16">
            <div>
              <p className="t-lead max-w-[46ch]">{project.summary}</p>
              {project.credit && <p className="mt-4 text-sm text-fg-2">{project.credit}</p>}
              <div className="mt-9">
                <div className="flex flex-wrap items-center gap-3">
                  <Link href={`/contacto?proyecto=${project.slug}`} className="btn btn-lime btn-sm">
                    Quiero algo así
                  </Link>
                  <ProjectActions project={project} showCase={false} showRequest={false} />
                </div>
              </div>
            </div>
            <dl className="grid content-start gap-5 sm:grid-cols-2 lg:grid-cols-1">
              <Meta term="Tipo">{kindsText(project)}</Meta>
              <Meta term="Tecnologías">{project.stack.join(", ")}</Meta>
              <Meta term="Estado">
                {live ? (
                  <a href={live.href} target="_blank" rel="noopener" className="link-line">
                    Publicado: {new URL(live.href).hostname}
                    <span className="sr-only"> (se abre en otra pestaña)</span>
                  </a>
                ) : (
                  "Sin enlace público"
                )}
              </Meta>
            </dl>
          </div>
        </div>
      </header>

      {project.image && (
        <div className="theme-night pb-24">
          <div className="shell">
            <figure>
              <div
                tabIndex={0}
                role="region"
                aria-label={`Captura de ${project.title}`}
                className="stage overflow-x-auto px-4 pt-6 md:overflow-hidden md:px-[6%] md:pt-[5%]"
                style={{ ["--tone" as string]: project.tone ?? "var(--night-3)" }}
              >
                <div className="relative min-w-[40rem] md:min-w-0">
                  <ViewTransition name={`captura-${project.slug}`} share="morph" default="none">
                    <div className="shot rounded-b-none">
                      <Image
                        src={project.image.src}
                        alt={project.image.alt}
                        placeholder="blur"
                        preload
                        sizes="(min-width: 92rem) 76rem, (min-width: 48rem) 88vw, 40rem"
                        className="h-auto w-full"
                      />
                    </div>
                  </ViewTransition>
                  {project.notes.map((note, i) =>
                    note.at ? (
                      <span
                        key={i}
                        aria-hidden="true"
                        className="hotspot"
                        style={{ left: `${note.at.x}%`, top: `${note.at.y}%`, ["--hotspot" as string]: i }}
                      >
                        {i + 1}
                      </span>
                    ) : null,
                  )}
                </div>
              </div>
              <figcaption className="mt-4 text-sm text-fg-2">
                Captura real del proyecto
                {placedNotes.length > 0 && ". Los números señalan las decisiones técnicas que explico más abajo"}.
                <span className="md:hidden"> Desliza para verla entera.</span>
              </figcaption>
            </figure>
          </div>
        </div>
      )}

      <div className="theme-paper sheet pb-24 pt-20 md:pt-28">
        <div className="shell flex flex-col gap-20 md:gap-28">
          <CaseBlock id="necesidad" title="La necesidad">
            <p className="text-[clamp(1.35rem,1.1rem+0.8vw,1.85rem)] font-semibold leading-[1.3] tracking-[-0.02em]">
              {project.problem}
            </p>
          </CaseBlock>

          {project.features.length > 0 && (
            <CaseBlock id="solucion" title="La solución">
              <p className="t-lead max-w-[52ch]">{project.summary}</p>
              <ul className="mt-8 grid gap-x-10 border-t border-line sm:grid-cols-2">
                {project.features.map((f) => (
                  <li key={f} data-reveal="" className="flex gap-3 border-b border-line py-4 text-[1.05rem]">
                    <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-[0.3em] size-4 shrink-0 text-volt" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="m3 8.5 3.2 3L13 4.5" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </CaseBlock>
          )}

          {project.gallery && project.gallery.length > 0 && (
            <CaseBlock id="pantallas" title="Más pantallas">
              <ProjectGallery title={project.title} shots={project.gallery} />
            </CaseBlock>
          )}

          {project.notes.length > 0 && (
            <CaseBlock id="decisiones" title="Decisiones técnicas">
              <ol className="flex flex-col">
                {project.notes.map((note, i) => (
                  <li key={note.text} data-reveal="rule" className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 border-t border-fg py-5">
                    <span
                      aria-hidden="true"
                      className={`num grid size-8 place-items-center rounded-full text-sm font-bold ${
                        note.at ? "bg-lime text-ink" : "border border-line-strong"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <p className="text-[1.1rem]">{note.text}</p>
                  </li>
                ))}
              </ol>
            </CaseBlock>
          )}

          <CaseBlock id="tecnologias" title="Con qué está hecho">
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li key={tech} className="chip min-h-10 px-4 text-[0.95rem]">
                  {tech}
                </li>
              ))}
            </ul>
          </CaseBlock>

          <CaseBlock id="resultado" title="El resultado">
            <p className="max-w-[60ch] text-[1.1rem]">
              {live ? (
                <>
                  El proyecto está publicado y puedes probarlo tú mismo en{" "}
                  <a href={live.href} target="_blank" rel="noopener" className="link-line font-semibold">
                    {new URL(live.href).hostname}
                    <span className="sr-only"> (se abre en otra pestaña)</span>
                  </a>
                  .
                </>
              ) : (
                "Es un proyecto sin enlace público: la captura de arriba es de la propia aplicación, con datos de ejemplo cuando hacía falta."
              )}
            </p>
          </CaseBlock>

          <section aria-labelledby="siguiente-paso" data-reveal="" className="theme-night rounded-[1.75rem] p-8 md:p-14">
            <h2 id="siguiente-paso" className="t-h3 max-w-[18ch]">
              ¿Necesitas algo parecido?
            </h2>
            <p className="mt-4 max-w-[52ch] text-fg-2">
              Cuéntame tu caso y te digo cómo lo plantearía, qué haría falta y cuánto costaría.
            </p>
            <Link href={`/contacto?proyecto=${project.slug}`} className="btn btn-lime mt-8">
              Quiero algo así
            </Link>
          </section>

          {next && next !== project && (
            <nav aria-label="Siguiente proyecto" className="border-t border-line pt-10">
              <Link href={`/proyectos/${next.slug}`} className="group grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_auto]">
                <span>
                  <span className="t-label block">Siguiente proyecto</span>
                  <span className="t-h3 mt-3 block">
                    <span className="stretch-hover [--wdth:110] group-hover:text-volt">{next.title}</span>
                  </span>
                </span>
                {next.image && (
                  <Image
                    src={next.image.src}
                    alt=""
                    sizes="16rem"
                    className="aspect-[16/10] w-full max-w-64 rounded-xl object-cover object-top shadow-[0_20px_40px_-20px_rgb(8_11_31/0.5)] transition-transform duration-500 group-hover:-rotate-2 group-hover:scale-105 motion-reduce:transition-none"
                  />
                )}
              </Link>
            </nav>
          )}
        </div>
      </div>
    </article>
    </PageTransition>
  );
}

function Meta({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="border-t border-line pt-3">
      <dt className="t-label">{term}</dt>
      <dd className="mt-1 font-medium">{children}</dd>
    </div>
  );
}

/** Bloque del caso: título fijo a la izquierda mientras se lee el contenido a la derecha. */
function CaseBlock({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid gap-6 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,2fr)] lg:gap-16">
      <h2 id={id} className="t-h4 lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
        {title}
      </h2>
      <div data-reveal="">{children}</div>
    </section>
  );
}
