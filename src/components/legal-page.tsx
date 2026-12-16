import type { ReactNode } from "react";

import { PageTransition } from "@/components/page-transition";

/** Plantilla de las páginas legales. */
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <PageTransition>
      <header className="theme-night pb-24 pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+4.5rem)]">
        <div className="shell">
          <h1 className="t-h2">{title}</h1>
        </div>
      </header>
      <div className="theme-paper sheet pb-24 pt-14 md:pt-20">
        <div className="shell">
          <div className="flex max-w-[66ch] flex-col gap-5 [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-6 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:tracking-[-0.02em]">
            {children}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
