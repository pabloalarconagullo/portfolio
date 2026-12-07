import Image from "next/image";
import Link from "next/link";

import { homeCases, homeReview, homeServices, homeWhy } from "@content/home";
import { getProject } from "@content/projects";
import { showcase } from "@content/showcase";
import { site } from "@content/site";

import { ReviewForm } from "./review-form";
import { Section } from "./section";
import { Showcase } from "./showcase";

/** Tres servicios para negocios, cada uno con lo que incluye y un enlace a la prueba. */
export function HomeServices() {
  return (
    <Section
      id="servicios"
      theme="white"
      sheet
      title="Qué hago por tu negocio"
      intro="Tres cosas, bien hechas. Si necesitas otra, pregúntame: probablemente la he hecho ya para mí."
    >
      <ul className="grid gap-x-8 gap-y-14 border-t border-line pt-10 md:grid-cols-3">
        {homeServices.map((s) => (
          <li key={s.id} className="flex flex-col">
            <h3 className="t-h4">{s.title}</h3>
            <p className="mt-3 max-w-[38ch] text-fg-2">{s.text}</p>
            <ul className="mt-6 flex flex-col border-t border-line">
              {s.points.map((p) => (
                <li key={p} className="border-b border-line py-2.5">
                  {p}
                </li>
              ))}
            </ul>
            <Link href={s.link.href} className="link-line mt-6 self-start py-2 font-semibold">
              {s.link.label}
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** El escaparate: todas las webs y aplicaciones, con filtro. */
export function HomeShowcase() {
  return (
    <Section
      id="proyectos"
      theme="paper"
      sheet
      title="Todas las webs"
      intro="Webs publicadas para negocios, ejemplos por sector que puedes abrir y probar, y las aplicaciones que he programado."
    >
      <Showcase items={showcase} />
    </Section>
  );
}

/** Tres casos reales en bloques alternos de imagen y texto. */
export function HomeCases() {
  const cases = homeCases.flatMap((c) => {
    const p = getProject(c.slug);
    return p?.image ? [{ ...c, image: p.image }] : [];
  });

  return (
    <Section id="casos" theme="night" title="Casos destacados" intro="Tres webs publicadas, contadas por dentro.">
      <ol className="flex flex-col gap-20 md:gap-28">
        {cases.map((c, i) => (
          <li key={c.slug} className="grid items-center gap-8 md:grid-cols-12 md:gap-x-10">
            <Link
              href={`/proyectos/${c.slug}`}
              tabIndex={-1}
              aria-hidden="true"
              className={`group block overflow-hidden rounded-[0.7rem] ring-1 ring-line md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}
            >
              <Image
                src={c.image.src}
                alt=""
                sizes="(min-width: 48rem) 55vw, calc(100vw - 2.5rem)"
                placeholder="blur"
                className="h-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] motion-reduce:transition-none"
              />
            </Link>
            <div className="md:col-span-5">
              <p className="t-label">{c.kicker}</p>
              <h3 className="t-h3 mt-4">{c.title}</h3>
              <p className="mt-5 max-w-[44ch] text-fg-2">{c.text}</p>
              <Link href={`/proyectos/${c.slug}`} className="link-line mt-7 inline-block py-2 font-semibold">
                Ver el caso<span className="sr-only">: {c.title}</span>
              </Link>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/** Por qué conmigo: tres razones que se pueden comprobar. */
export function HomeWhy() {
  return (
    <Section id="por-que" theme="white" sheet title="Por qué trabajar conmigo">
      <ul className="grid gap-x-8 gap-y-10 md:grid-cols-3">
        {homeWhy.map((w) => (
          <li key={w.title} className="border-t-2 border-fg pt-6">
            <h3 className="t-h4">{w.title}</h3>
            <p className="mt-3 max-w-[38ch] text-fg-2">{w.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Revisión gratuita de la web que ya tiene el negocio. */
export function HomeReview() {
  return (
    <section id="revision" aria-labelledby="revision-titulo" className="theme-paper sheet pb-24 pt-20 md:pb-32 md:pt-28">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-5">
          <h2 id="revision-titulo" className="t-h3 max-w-[18ch]">
            {homeReview.title}
          </h2>
          <p className="t-lead mt-8 max-w-[44ch]">{homeReview.text}</p>
        </div>
        <div className="rounded-[0.8rem] bg-surface p-6 ring-1 ring-line sm:p-8 lg:col-span-6 lg:col-start-7">
          <ReviewForm email={site.email} />
        </div>
      </div>
    </section>
  );
}
