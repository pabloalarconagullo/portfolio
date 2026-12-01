import Link from "next/link";

import { featuredProjects, visibleProjects } from "@content/projects";
import { services } from "@content/services";
import { displayName, site } from "@content/site";
import { AboutSection } from "@/components/about-section";
import { ContactBlock } from "@/components/contact-section";
import { Hero } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { PricingSection } from "@/components/pricing-section";
import { ProcessSection } from "@/components/process-section";
import { ProjectIndex } from "@/components/project-index";
import { Section } from "@/components/section";
import { SelectedWork } from "@/components/selected-work";
import { ServicesSection } from "@/components/services-section";
import { absolute, baseUrl } from "@/lib/seo";

export default function Home() {
  const rest = visibleProjects.filter((p) => !featuredProjects.includes(p));
  const person = site.name
    ? {
        "@type": "Person",
        "@id": `${baseUrl}/#persona`,
        name: site.name,
        url: baseUrl,
        ...(site.role && { jobTitle: site.role }),
        ...(site.location && { address: { "@type": "PostalAddress", addressLocality: site.location, addressCountry: "ES" } }),
        ...(site.profiles.length > 0 && { sameAs: site.profiles.map((p) => p.href) }),
        knowsAbout: services.map((s) => s.title),
      }
    : null;

  return (
    <PageTransition>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": `${baseUrl}/#web`,
              name: displayName,
              url: baseUrl,
              description: site.hero.description,
              inLanguage: "es",
              ...(person && { author: { "@id": person["@id"] } }),
            },
            ...(person ? [person] : []),
            {
              "@type": "ProfessionalService",
              name: `${displayName}: desarrollo web y aplicaciones a medida`,
              url: baseUrl,
              description: site.hero.description,
              ...(site.email && { email: site.email }),
              ...(site.location && { areaServed: "España", address: { "@type": "PostalAddress", addressLocality: site.location, addressCountry: "ES" } }),
              ...(person && { founder: { "@id": person["@id"] } }),
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Servicios",
                itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.value } })),
              },
            },
            {
              "@type": "ItemList",
              name: "Proyectos destacados",
              itemListElement: featuredProjects.map((p, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: absolute(`/proyectos/${p.slug}`),
                name: p.title,
              })),
            },
          ],
        }}
      />

      <div className="read-progress" aria-hidden="true" />
      <Hero />

      <Section
        id="proyectos"
        theme="night"
        title="Trabajo seleccionado"
        intro={
          <nav aria-label="Proyectos destacados">
            <p className="text-[1rem]">Seis proyectos reales, con capturas de cada aplicación:</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-8 border-t border-line text-[1rem] text-fg">
              {featuredProjects.map((p) => (
                <li key={p.slug} className="border-b border-line">
                  <Link href={`/#${p.slug}`} className="group flex min-h-11 items-center gap-2.5 py-2 font-semibold">
                    <span aria-hidden="true" className="h-px w-3 bg-lime transition-[width] duration-300 group-hover:w-6" />
                    <span className="group-hover:text-accent">{p.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        }
      >
        <SelectedWork projects={featuredProjects} />
      </Section>

      {rest.length > 0 && (
        <section aria-labelledby="mas-proyectos-titulo" className="theme-paper sheet pb-24 pt-20 md:pb-32 md:pt-28">
          <div className="shell">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <h2 id="mas-proyectos-titulo" data-split="lines" className="t-h3 max-w-[16ch]">
                Y {rest.length} proyectos más
              </h2>
              <Link href="/proyectos" className="btn btn-ghost btn-sm">
                Ver los {visibleProjects.length} juntos
              </Link>
            </div>
            <ProjectIndex projects={rest} />
          </div>
        </section>
      )}

      <ServicesSection />
      <PricingSection />
      <ProcessSection />
      <AboutSection />

      <section
        id="contacto"
        aria-labelledby="contacto-titulo"
        data-hide-mobile-cta=""
        className="theme-night sheet pb-24 pt-20 md:pb-32 md:pt-28"
      >
        <div className="shell">
          <div className="mb-14 md:mb-20">
            <h2 id="contacto-titulo" data-split="lines" className="t-h2 max-w-[14ch]">
              {site.contact.title}
            </h2>
            <p data-reveal="" className="t-lead mt-8 max-w-[52ch]">
              {site.contact.intro}
            </p>
          </div>
          <ContactBlock />
        </div>
      </section>
    </PageTransition>
  );
}
