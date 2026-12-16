import Image from "next/image";
import Link from "next/link";

import { homeAbout, homeBand, homeCustom, homeFaq, homeIncluded, homeReview, homeSteps, homeStrategy, homeTypes } from "@content/home";
import { formatPrice, formatPriceWithVat, pricing } from "@content/pricing";
import { showcase } from "@content/showcase";
import { site } from "@content/site";

import photo from "@/assets/pablo-alarcon.webp";

import { ReviewForm } from "./review-form";
import { Section } from "./section";
import { Showcase } from "./showcase";
import { StrategyChart } from "./strategy-charts";

function Check({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className={`mt-[0.3em] size-4 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2">
      <path className="check-path" pathLength={1} d="m3 8.5 3.2 3L13 4.5" />
    </svg>
  );
}

/** Franja de color con los servicios, justo bajo la primera pantalla. */
export function HomeBand() {
  return (
    <div className="home-band hidden sm:block">
      <p className="sr-only">Servicios:</p>
      <ul className="shell flex flex-wrap items-center justify-center gap-x-5 gap-y-1 py-4 text-[0.95rem] font-semibold">
        {homeBand.map((s, i) => (
          <li key={s} className="flex items-center gap-5">
            {i > 0 && <span aria-hidden="true">•</span>}
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Nombres de webs hechas para negocios y profesionales, en lugar de logos de clientes. No todas están publicadas. */
export function HomeClients() {
  const names = showcase.filter((s) => s.category === "negocio").map((s) => s.title);
  return (
    <section aria-label="Webs para negocios" className="theme-white border-b border-line">
      <div className="shell flex flex-col gap-4 py-8 md:flex-row md:py-10 md:items-center md:gap-12">
        <p className="t-label shrink-0 md:max-w-[12rem]">Algunas webs que he hecho para negocios y profesionales</p>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-1.5 md:gap-x-10 md:gap-y-3">
          {names.map((n) => (
            <li key={n} className="t-wide text-[1rem] font-extrabold tracking-[-0.03em] md:text-[1.15rem] text-fg-2 [--wdth:112]">
              {n}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Tipos de web en filas: imagen, qué es, qué incluye y precio con su botón. */
export function HomeTypes() {
  const plans = pricing.groups[0].plans;
  const rows = homeTypes.flatMap((t) => {
    const plan = plans.find((p) => p.id === t.plan);
    return plan ? [{ ...t, plan }] : [];
  });

  return (
    <Section id="precios" theme="white" align="split" title="Tipos de web y precios" intro="Estos son los encargos más habituales, con lo que incluye cada uno y su precio cerrado. Si no tienes claro cuál te conviene, lo vemos juntos en la primera llamada.">
      <ul className="home-types">
        {rows.map(({ plan, image, text }) => (
          <li key={plan.id} className="home-type" data-reveal="row">
            <Image src={image} alt="" width={1200} height={750} sizes="(min-width: 64rem) 10rem, 40vw" className="home-type-img" />
            <div>
              <h3 className="t-h4">{plan.name}</h3>
              <p className="mt-2 max-w-[38ch] text-[0.97rem] text-fg-2">{text}</p>
            </div>
            <ul className="home-type-features">
              {plan.features.map((f, j) => (
                <li key={f} className="flex gap-2.5" style={{ "--j": j } as React.CSSProperties}>
                  <Check className="text-volt" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="home-type-price">
              <p className="num">
                <span className="t-wide text-[2rem] font-extrabold leading-none tracking-[-0.05em] [--wdth:112]">{formatPrice(plan)}</span>
                <span className="ml-1.5 text-sm font-semibold text-fg-2">
                  {plan.per && `/${plan.per} `}+ IVA
                </span>
              </p>
              <p className="num mt-1 text-[0.82rem] text-fg-2">
                {formatPriceWithVat(plan)}
                {plan.per && `/${plan.per}`} con IVA
              </p>
              <Link href={`/contacto?plan=${plan.id}`} aria-label={`Pedir presupuesto: ${plan.name}`} className="btn btn-ghost btn-sm mt-4">
                Pedir presupuesto
              </Link>
            </div>
          </li>
        ))}
        <li className="home-type" data-reveal="row">
          <Image src={homeCustom.image} alt="" width={1200} height={750} sizes="(min-width: 64rem) 10rem, 40vw" className="home-type-img" />
          <div>
            <h3 className="t-h4">{homeCustom.name}</h3>
            <p className="mt-2 max-w-[38ch] text-[0.97rem] text-fg-2">{homeCustom.text}</p>
          </div>
          <div className="hidden lg:block" />
          <div className="home-type-price">
            <p className="t-wide whitespace-nowrap text-[1.45rem] font-extrabold leading-none tracking-[-0.04em] [--wdth:108]">A presupuesto</p>
            <Link href="/contacto" aria-label={`Pedir presupuesto: ${homeCustom.name}`} className="btn btn-ghost btn-sm mt-4">
              Pedir presupuesto
            </Link>
          </div>
        </li>
      </ul>
      <p className="mt-8 max-w-[65ch] text-sm text-fg-2">
        {pricing.taxNote} {pricing.terms.join(" ")}
      </p>
    </Section>
  );
}

/** Estrategia: tres tarjetas escalonadas, cada una con su gráfica ilustrativa. */
export function HomeStrategy() {
  return (
    <Section id="estrategia" theme="paper" sheet align="split" title={homeStrategy.title} intro={homeStrategy.intro}>
      <ul className="strategy-list">
        {homeStrategy.cards.map((c, i) => (
          <li key={c.title} className="strategy-card" style={{ "--i": i } as React.CSSProperties}>
            <div className="strategy-chart-box">
              <StrategyChart kind={c.chart} />
              <span className="strategy-tag">Gráfico ilustrativo</span>
            </div>
            <h3 className="mt-6 text-[1.5rem] font-bold leading-tight tracking-[-0.02em]">{c.title}</h3>
            <p className="mt-3 text-fg-2">
              {c.text.map(([t, strong]) => (strong ? <strong key={t} className="font-semibold text-fg">{t}</strong> : <span key={t}>{t}</span>))}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-sm text-fg-2 md:mt-16">{homeStrategy.note}</p>
    </Section>
  );
}

/** El escaparate: todas las webs y aplicaciones, con filtro. */
export function HomeShowcase() {
  return (
    <Section
      id="proyectos"
      theme="white"
      sheet
      align="split"
      title="Algunas webs que he diseñado"
      intro="Webs para negocios y profesionales, ejemplos por sector que puedes abrir y probar, y las aplicaciones que he programado."
    >
      <Showcase items={showcase} />
    </Section>
  );
}

/** Lo que llevan todas las webs: bloque oscuro con la lista de garantías. */
export function HomeIncluded() {
  return (
    <section id="incluido" aria-labelledby="incluido-titulo" className="theme-night sheet section-pad">
      <div className="shell grid gap-8 md:gap-12 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-4">
          <p className="t-label text-lime">Incluido en todas las webs</p>
          <h2 id="incluido-titulo" className="t-h3 mt-4 max-w-[12ch]">
            {homeIncluded.title}
          </h2>
          <p className="mt-6 max-w-[40ch] text-fg-2">{homeIncluded.text}</p>
        </div>
        <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          {homeIncluded.items.map((it, i) => (
            <li key={it.title} className="included-item flex gap-3 py-4 md:py-6" data-reveal="item" style={{ "--i": i % 2 } as React.CSSProperties}>
              <Check className="text-lime" />
              <div>
                <h3 className="text-[1.1rem] font-bold">{it.title}</h3>
                <p className="mt-1.5 text-[0.97rem] text-fg-2">{it.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Método en cinco pasos, en línea: la numeración es información (es una secuencia). */
export function HomeSteps() {
  return (
    <Section id="proceso" theme="paper" sheet align="split" title="Cómo hago tu web, paso a paso" intro="Desde la primera llamada hasta que la web está publicada, sabes en qué fase estamos y qué necesito de ti en cada momento.">
      <ol className="home-steps" data-reveal="steps">
        {homeSteps.map((s, i) => (
          <li key={s.title} style={{ "--i": i } as React.CSSProperties}>
            <span aria-hidden="true" className={`home-step-n num ${i === homeSteps.length - 1 ? "is-last" : ""}`}>
              {i + 1}
            </span>
            <h3 className="mt-5 text-[1.15rem] font-bold">
              <span className="sr-only">Paso {i + 1}: </span>
              {s.title}
            </h3>
            <p className="mt-2 text-[0.97rem] text-fg-2">{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/** Sobre mí: foto con cifras debajo y, encima, la tarjeta de acento con el texto. */
export function HomeAbout() {
  return (
    <section id="sobre-mi" aria-labelledby="sobre-mi-titulo" className="theme-white sheet section-pad">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1">
          <figure className="relative overflow-hidden rounded-[1.25rem] bg-night">
            <Image
              src={photo}
              alt={`${site.name ?? "Pablo"} en su puesto de trabajo, con camisa azul clara, delante de dos monitores con código.`}
              placeholder="blur"
              quality={90}
              sizes="(min-width: 64rem) 55vw, 100vw"
              className="aspect-[4/3] h-auto w-full object-cover object-[50%_30%]"
            />
            <figcaption className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-ink">
              {site.name} · {site.location}
            </figcaption>
          </figure>
          <dl className="mt-8 hidden grid-cols-4 gap-6 border-t-2 border-fg pt-6 sm:grid">
            {homeAbout.stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="t-wide num text-[1.9rem] font-extrabold leading-none tracking-[-0.04em] [--wdth:110]">{s.value}</dd>
                <dd aria-hidden="true" className="mt-2 text-sm text-fg-2">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="about-card z-10 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:mt-24 lg:self-start">
          <p className="text-sm font-semibold">{homeAbout.label}</p>
          <h2 id="sobre-mi-titulo" className="t-h3 mt-3 text-[clamp(1.9rem,1.2rem+1.8vw,2.8rem)]">
            {homeAbout.title}
          </h2>
          {homeAbout.paragraphs.map((p) => (
            <p key={p} className="mt-5 max-w-[48ch]">
              {p}
            </p>
          ))}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/#contacto" className="btn btn-ink">
              Empezar mi proyecto
            </Link>
            <Link href="/#proyectos" className="link-line py-2 font-semibold">
              Ver mis trabajos
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Preguntas frecuentes en acordeón nativo (details/summary): funciona sin JavaScript. */
export function HomeFaq() {
  return (
    <Section id="preguntas" theme="paper" sheet title="Preguntas frecuentes">
      <div className="home-faq border-t-2 border-fg">
        {homeFaq.map((f) => (
          <details key={f.q} className="border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-[1.05rem] md:py-6 md:text-[1.15rem] font-semibold">
              {f.q}
              <span aria-hidden="true" className="faq-icon" />
            </summary>
            <p className="max-w-[70ch] pb-7 text-fg-2">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

/** Revisión gratuita de la web que ya tiene el negocio. */
export function HomeReview() {
  return (
    <section id="revision" aria-labelledby="revision-titulo" className="theme-white sheet section-pad">
      <div className="shell grid gap-8 md:gap-12 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-5">
          <h2 id="revision-titulo" className="t-h3 max-w-[18ch]">
            {homeReview.title}
          </h2>
          <p className="t-lead mt-5 max-w-[44ch] md:mt-8">{homeReview.text}</p>
        </div>
        <div className="rounded-[0.8rem] bg-surface p-6 ring-1 ring-line sm:p-8 lg:col-span-6 lg:col-start-7">
          <ReviewForm email={site.email} />
        </div>
      </div>
    </section>
  );
}
