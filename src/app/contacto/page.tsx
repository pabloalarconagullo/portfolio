import type { Metadata } from "next";

import { getPlan, planLabel } from "@content/pricing";
import { getProject } from "@content/projects";
import { site } from "@content/site";
import { ContactBlock } from "@/components/contact-section";
import { PageTransition } from "@/components/page-transition";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Cuéntame qué necesitas y te respondo con preguntas concretas o una primera propuesta para tu web o aplicación.",
  alternates: { canonical: "/contacto" },
};

export default async function ContactPage({ searchParams }: PageProps<"/contacto">) {
  const { proyecto, plan: planId } = await searchParams;
  const reference = typeof proyecto === "string" ? (getProject(proyecto) ?? null) : null;
  const plan = typeof planId === "string" ? getPlan(planId) : undefined;

  return (
    <PageTransition>
    <div className="theme-night pb-24 pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+4.5rem)]">
      <div className="shell">
        <div className="mb-14 md:mb-20">
          <h1 className="t-h2 max-w-[14ch]">{site.contact.title}</h1>
          <p className="t-lead mt-8 max-w-[52ch]">{site.contact.intro}</p>
        </div>
        <ContactBlock reference={reference} plan={plan ? { value: plan.id, label: planLabel(plan) } : null} />
      </div>
    </div>
    </PageTransition>
  );
}
