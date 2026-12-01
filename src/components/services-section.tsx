import { getProject, type Project } from "@content/projects";
import { services } from "@content/services";

import { Section } from "./section";
import { ServicesExplorer, type ServiceView } from "./services-explorer";

export function ServicesSection() {
  const items: ServiceView[] = services.map((service) => {
    const examples = service.examples.map(getProject).filter((p): p is Project => p !== undefined);
    const lead = examples.find((p) => p.image);
    return {
      ...service,
      examples: examples.map((p) => ({ slug: p.slug, title: p.title })),
      image: lead?.image ? { src: lead.image.src, alt: "", title: lead.title, slug: lead.slug } : null,
    };
  });

  return (
    <Section
      id="servicios"
      theme="white"
      sheet
      title="Qué puedo hacer por tu negocio"
      intro="Siete formas de convertir un problema concreto en una herramienta. Cada una con un proyecto real que la demuestra."
    >
      <ServicesExplorer services={items} />
    </Section>
  );
}
