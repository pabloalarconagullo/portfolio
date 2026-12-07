import { featuredProjects } from "@content/projects";
import { services } from "@content/services";
import { displayName, site } from "@content/site";
import { AboutSection } from "@/components/about-section";
import { ContactBlock } from "@/components/contact-section";
import { Hero } from "@/components/hero";
import { HomeCases, HomeReview, HomeServices, HomeShowcase, HomeWhy } from "@/components/home-sections";
import { JsonLd } from "@/components/json-ld";
import { PageTransition } from "@/components/page-transition";
import { PricingSection } from "@/components/pricing-section";
import { ProcessSection } from "@/components/process-section";
import { absolute, baseUrl } from "@/lib/seo";

export default function Home() {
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
      <Hero />
      <HomeServices />
      <HomeShowcase />
      <HomeCases />
      <HomeWhy />
      <ProcessSection />
      <PricingSection />
      <AboutSection />
      <HomeReview />

      <section
        id="contacto"
        aria-labelledby="contacto-titulo"
        data-hide-mobile-cta=""
        className="theme-night sheet pb-24 pt-20 md:pb-32 md:pt-28"
      >
        <div className="shell">
          <div className="mb-14 md:mb-20">
            <h2 id="contacto-titulo" className="t-h2 max-w-[14ch]">
              {site.contact.title}
            </h2>
            <p className="t-lead mt-8 max-w-[52ch]">
              {site.contact.intro}
            </p>
          </div>
          <ContactBlock />
        </div>
      </section>
    </PageTransition>
  );
}
