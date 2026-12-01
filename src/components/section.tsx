import type { ReactNode } from "react";

/**
 * Sección de portada: título grande a la izquierda y una entradilla breve a la derecha.
 * `theme` elige la superficie; `sheet` la apila sobre la anterior con esquinas redondeadas.
 */
export function Section({
  id,
  title,
  intro,
  children,
  theme = "paper",
  sheet = false,
  className = "",
  hideMobileCta = false,
}: {
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  theme?: "paper" | "night" | "white";
  sheet?: boolean;
  className?: string;
  /** Oculta el botón fijo de contacto en móvil mientras la sección está en pantalla. */
  hideMobileCta?: boolean;
}) {
  const surface = theme === "night" ? "theme-night" : theme === "white" ? "theme-paper theme-white" : "theme-paper";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      data-hide-mobile-cta={hideMobileCta ? "" : undefined}
      className={`${surface} ${sheet ? "sheet" : ""} pb-24 pt-20 md:pb-32 md:pt-28 ${className}`}
    >
      <div className="shell">
        <SectionHeading id={id} title={title} intro={intro} />
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({ id, title, intro }: { id: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <div className="mb-14 grid grid-cols-1 gap-6 md:mb-20 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
      <h2 id={`${id}-titulo`} data-split="lines" className="t-h2 max-w-[13ch]">
        {title}
      </h2>
      {intro && (
        <div data-reveal="" className="t-lead max-w-[42ch] lg:justify-self-end" style={{ ["--i" as string]: 2 }}>
          {intro}
        </div>
      )}
    </div>
  );
}
