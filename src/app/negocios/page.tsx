import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { negocios } from "@content/negocios";
import { formatPrice, formatPriceWithVat, pricing } from "@content/pricing";
import { getProject } from "@content/projects";
import { site } from "@content/site";
import { HeroPhones } from "@/components/hero-phones";
import { PageTransition } from "@/components/page-transition";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Webs para negocios de Elche y alrededores",
  description:
    "Webs rápidas y a medida para bares, talleres, clínicas y comercios: de la charla a la web publicada en 1–2 semanas, desde 350 € + IVA.",
  alternates: { canonical: "/negocios" },
};

const phone = site.channels.find((c) => c.href.startsWith("tel:"));
const whatsapp = site.channels.find((c) => c.href.includes("wa.me"));

/** Llamar, WhatsApp y correo: arriba del todo y al final. */
function ContactButtons({ lime = false }: { lime?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      {phone && (
        <a href={phone.href} className={`btn ${lime ? "btn-lime" : "btn-primary"}`}>
          Llamar · {phone.value}
        </a>
      )}
      {whatsapp && (
        <a href={whatsapp.href} target="_blank" rel="noopener" className="btn btn-ghost">
          WhatsApp<span className="sr-only"> (se abre en otra pestaña)</span>
        </a>
      )}
      {site.email && (
        <a href={`mailto:${site.email}`} className="btn btn-ghost">
          Correo
        </a>
      )}
    </div>
  );
}

export default function NegociosPage() {
  const work = negocios.workSlugs.map(getProject).filter((p) => !!p?.image);
  const plans = pricing.groups.flatMap((g) => g.plans);

  return (
    <PageTransition>
      <header
        data-hide-mobile-cta=""
        className="theme-night pb-14 pt-[calc(var(--header-h)+1.75rem)] md:pb-24 lg:pt-[calc(var(--header-h)+3.5rem)]"
      >
        <div className="shell grid gap-7 lg:grid-cols-12 lg:items-center lg:gap-x-8">
          <div className="lg:col-span-7">
            <h1 className="t-h2 max-w-[16ch]">{negocios.headline}</h1>
            <p className="t-lead mt-5 max-w-[44ch] lg:mt-7">{negocios.intro}</p>
            <div className="mt-8 hidden lg:block">
              <ContactButtons lime />
            </div>
          </div>
          <div className="lg:col-span-5">
            <HeroPhones items={negocios.examples.map(({ slug, short, name }) => ({ slug, short, name }))} />
          </div>
          <div className="lg:hidden">
            <ContactButtons lime />
          </div>
        </div>
      </header>

      <Section id="que-hago" sheet title="Qué hago">
        <ol className="grid gap-5 md:grid-cols-3">
          {negocios.services.map((s, i) => (
            <li key={s.title} className="rounded-[1.5rem] p-7 ring-1 ring-line md:p-8">
              <p className="num text-fg-2">{String(i + 1).padStart(2, "0")}</p>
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
        <ul className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {negocios.examples.map((ex) => (
            <li key={ex.slug}>
              <a href={`/ejemplos/${ex.slug}`} className="group block">
                <span className="block overflow-hidden rounded-[1.4rem] ring-1 ring-line">
                  <Image
                    src={`/ejemplos/capturas/${ex.slug}.webp`}
                    alt={`Web de ejemplo de ${ex.name} en el móvil`}
                    width={780}
                    height={1688}
                    sizes="(min-width: 64rem) 22vw, 45vw"
                    className="h-auto w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 motion-reduce:transition-none"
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

      <Section id="trabajos" theme="paper" title="Trabajos recientes" intro="Webs reales, publicadas y en uso.">
        <ul className="grid gap-8 md:grid-cols-2">
          {work.map((p) =>
            p?.image ? (
              <li key={p.slug}>
                <Link href={`/proyectos/${p.slug}`} className="group block">
                  <Image
                    src={p.image.src}
                    alt={p.image.alt}
                    placeholder="blur"
                    sizes="(min-width: 48rem) 45vw, calc(100vw - 2.5rem)"
                    className="h-auto w-full rounded-[1.25rem] ring-1 ring-line"
                  />
                  <h3 className="mt-4 text-[1.25rem] font-bold group-hover:underline">{p.title}</h3>
                  <p className="mt-1 text-fg-2">{p.summary}</p>
                </Link>
              </li>
            ) : null,
          )}
        </ul>
      </Section>

      <Section id="precios-negocios" theme="night" sheet title="Precios" intro="Precio cerrado, con el total con IVA a la vista.">
        <ul className="grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <li
              key={plan.id}
              className={`flex flex-col rounded-[1.5rem] p-7 md:p-9 ${plan.featured ? "bg-volt text-white" : "bg-night-2 ring-1 ring-white/10"}`}
            >
              <h3 className="text-[1.5rem] font-extrabold">{plan.name}</h3>
              <p className={plan.featured ? "text-white/85" : "text-fg-2"}>{plan.description}</p>
              <p className="num mt-6">
                <span className="text-[3rem] font-extrabold leading-none">{formatPrice(plan)}</span>{" "}
                <span className="font-semibold">{plan.per ? `/${plan.per} ` : ""}+ IVA</span>
              </p>
              <p className={`num mt-2 text-sm ${plan.featured ? "text-white/85" : "text-fg-2"}`}>
                {formatPriceWithVat(plan)}
                {plan.per && `/${plan.per}`} con IVA incluido{plan.time && !plan.per ? ` · Plazo: ${plan.time}` : ""}
              </p>
              <ul className={`mt-6 flex flex-col gap-2 border-t pt-6 ${plan.featured ? "border-white/25" : "border-white/10"}`}>
                {plan.features.map((f) => (
                  <li key={f}>✓ {f}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-[70ch] text-fg-2">{pricing.terms.join(" ")}</p>
      </Section>

      <Section id="como-trabajamos" sheet title="Cómo trabajamos">
        <div className="grid gap-12 lg:grid-cols-2">
          <ol className="flex flex-col gap-6">
            {negocios.steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span aria-hidden="true" className="num grid size-9 shrink-0 place-items-center rounded-full bg-volt font-bold text-white">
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
            <ul className="mt-5 flex flex-col gap-3">
              {negocios.guarantees.map((g) => (
                <li key={g.title}>
                  <strong>{g.title}:</strong> <span className="text-fg-2">{g.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="hablamos" theme="night" sheet title={negocios.cta.title} intro={negocios.cta.text} hideMobileCta>
        <ContactButtons lime />
        {site.email && (
          <p className="mt-8 text-fg-2">
            {phone?.value} · <a href={`mailto:${site.email}`} className="link-line">{site.email}</a>
          </p>
        )}
      </Section>
    </PageTransition>
  );
}
