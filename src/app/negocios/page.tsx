import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { negocios } from "@content/negocios";
import { formatPrice, formatPriceWithVat, pricing } from "@content/pricing";
import { getProject } from "@content/projects";
import { site } from "@content/site";
import { ContactButtons } from "@/components/contact-buttons";
import { HeroSites } from "@/components/hero-sites";
import { PageTransition } from "@/components/page-transition";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Webs para negocios de Elche y alrededores",
  description:
    "Webs rápidas y a medida para bares, talleres, clínicas y comercios: de la charla a la web publicada en 1–2 semanas, desde 350 € + IVA.",
  alternates: { canonical: "/negocios" },
};

export default function NegociosPage() {
  const work = negocios.workSlugs.map(getProject).filter((p) => !!p?.image);
  const plans = pricing.groups.flatMap((g) => g.plans);

  return (
    <PageTransition>
      <header
        data-hide-mobile-cta=""
        className="overflow-x-clip theme-night pb-14 pt-[calc(var(--header-h)+1.75rem)] md:pb-24 lg:pt-[calc(var(--header-h)+3.5rem)]"
      >
        <div className="shell grid gap-7 lg:grid-cols-12 lg:items-center lg:gap-x-8">
          <div className="lg:col-span-5">
            <h1 className="neg-in t-h2 max-w-[16ch]" style={{ "--i": 0 } as React.CSSProperties}>{negocios.headline}</h1>
            <p className="neg-in t-lead mt-5 max-w-[44ch] lg:mt-7" style={{ "--i": 1 } as React.CSSProperties}>{negocios.intro}</p>
            <div className="neg-in mt-8 hidden lg:block" style={{ "--i": 2 } as React.CSSProperties}>
              <ContactButtons lime />
            </div>
          </div>
          <div className="min-w-0 lg:col-span-7">
            <HeroSites items={negocios.examples.map(({ slug, short, name }) => ({ slug, short, name }))} />
          </div>
          <div className="lg:hidden">
            <ContactButtons lime />
          </div>
        </div>
      </header>

      <Section id="que-hago" sheet title="Qué hago">
        <ol className="grid gap-5 md:grid-cols-3" data-reveal="neg-cards">
          {negocios.services.map((s, i) => (
            <li key={s.title} className="neg-card rounded-[1.5rem] p-7 ring-1 ring-line md:p-8" style={{ "--i": i } as React.CSSProperties}>
              <p className="neg-card-n num text-fg-2">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-[1.35rem] font-bold">{s.title}</h3>
              <p className="mt-3 text-fg-2">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        id="ejemplos"
        theme="white"
        title="Ejemplos por sector"
        intro="Cuatro webs de negocios inventados para que veáis cómo quedaría la vuestra. Abridlas en el móvil: funcionan."
      >
        <ul className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4" data-reveal="neg-phones">
          {negocios.examples.map((ex, i) => (
            <li key={ex.slug} style={{ "--i": i } as React.CSSProperties}>
              <a href={`/ejemplos/${ex.slug}`} className="group block">
                <span className="neg-phone block overflow-hidden rounded-[1.4rem] ring-1 ring-line">
                  <Image
                    src={`/ejemplos/capturas/${ex.slug}.webp`}
                    alt={`Web de ejemplo de ${ex.name} en el móvil`}
                    width={780}
                    height={1688}
                    sizes="(min-width: 64rem) 22vw, 45vw"
                    className="neg-phone-img h-auto w-full"
                  />
                </span>
                <span className="t-label mt-4 block">{ex.sector}</span>
                <span className="mt-1 block text-[1.15rem] font-bold group-hover:underline">{ex.name}</span>
                <span className="mt-1 block text-fg-2">{ex.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="trabajos" theme="paper" title="Trabajos recientes" intro="Webs diseñadas y programadas de principio a fin.">
        <ul className="grid gap-8 md:grid-cols-2">
          {work.map((p) =>
            p?.image ? (
              <li key={p.slug} data-reveal="neg-work">
                <Link href={`/proyectos/${p.slug}`} className="group block">
                  <span className="neg-work-frame block overflow-hidden rounded-[1.25rem] ring-1 ring-line">
                    <Image
                      src={p.image.src}
                      alt={p.image.alt}
                      placeholder="blur"
                      sizes="(min-width: 48rem) 45vw, calc(100vw - 2.5rem)"
                      className="neg-work-img h-auto w-full"
                    />
                  </span>
                  <h3 className="mt-4 text-[1.25rem] font-bold group-hover:underline">{p.title}</h3>
                  <p className="mt-1 text-fg-2">{p.summary}</p>
                </Link>
              </li>
            ) : null,
          )}
        </ul>
      </Section>

      <Section id="precios-negocios" theme="night" sheet title="Precios" intro="Precio cerrado, con el total con IVA a la vista.">
        <ul className="grid gap-4 lg:grid-cols-3" data-reveal="neg-plans">
          {plans.map((plan, i) => (
            <li
              key={plan.id}
              style={{ "--i": i } as React.CSSProperties}
              className={`neg-plan flex flex-col rounded-[1.5rem] p-7 md:p-9 ${plan.featured ? "bg-volt text-white" : "bg-night-2 ring-1 ring-white/10"}`}
            >
              <h3 className="text-[1.5rem] font-extrabold">{plan.name}</h3>
              <p className={plan.featured ? "text-white" : "text-fg-2"}>{plan.description}</p>
              <p className="num mt-6">
                <span className="text-[3rem] font-extrabold leading-none">{formatPrice(plan)}</span>{" "}
                <span className="font-semibold">{plan.per ? `/${plan.per} ` : ""}+ IVA</span>
              </p>
              <p className={`num mt-2 text-sm ${plan.featured ? "text-white" : "text-fg-2"}`}>
                {formatPriceWithVat(plan)}
                {plan.per && `/${plan.per}`} con IVA incluido{plan.time && !plan.per ? ` · Plazo: ${plan.time}` : ""}
              </p>
              <ul className={`mt-6 flex flex-col gap-2 border-t pt-6 ${plan.featured ? "border-white/25" : "border-white/10"}`}>
                {plan.features.map((f, j) => (
                  <li key={f} className="neg-feature" style={{ "--j": j } as React.CSSProperties}>
                    <span aria-hidden="true" className="neg-check">✓</span> {f}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-[70ch] text-fg-2">{pricing.terms.join(" ")}</p>
      </Section>

      <Section id="como-trabajamos" sheet title="Cómo trabajamos">
        <div className="grid gap-12 lg:grid-cols-2">
          <ol className="flex flex-col gap-6" data-reveal="neg-steps">
            {negocios.steps.map((s, i) => (
              <li key={s.title} className="neg-step flex gap-4" style={{ "--i": i } as React.CSSProperties}>
                <span aria-hidden="true" className="neg-step-n num grid size-9 shrink-0 place-items-center rounded-full bg-volt font-bold text-white">
                  {i + 1}
                </span>
                <p className="pt-1.5">
                  <strong>{s.title}</strong> {s.text}
                </p>
              </li>
            ))}
          </ol>
          <div>
            <h3 className="t-label">Lo que garantizo</h3>
            <ul className="mt-5 flex flex-col gap-3" data-reveal="neg-list">
              {negocios.guarantees.map((g, i) => (
                <li key={g.title} className="neg-guarantee" style={{ "--i": i } as React.CSSProperties}>
                  <strong>{g.title}:</strong> <span className="text-fg-2">{g.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="hablamos" theme="night" sheet title={negocios.cta.title} intro={negocios.cta.text} hideMobileCta>
        <div data-reveal="neg-cta">
          <ContactButtons lime />
        </div>
        {site.email && (
          <p className="mt-8 text-fg-2">
            {site.channels.find((c) => c.href.startsWith("tel:"))?.value} · <a href={`mailto:${site.email}`} className="link-line">{site.email}</a>
          </p>
        )}
      </Section>
    </PageTransition>
  );
}
