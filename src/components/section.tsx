import type { ReactNode } from "react";

type Heading = {
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  /** `start`: título a la izquierda y entradilla a la derecha. `center`: todo centrado. */
  align?: "start" | "center";
  /** `label`: el h2 es una etiqueta pequeña y `intro` es la frase protagonista. */
  variant?: "display" | "label";
};

/**
 * Sección de portada. `theme` elige la superficie; `sheet` la apila sobre la anterior con
 * esquinas redondeadas. El encabezado admite variantes para que no todas las secciones
 * se presenten igual.
 */
export function Section({
  children,
  theme = "paper",
  sheet = false,
  className = "",
  hideMobileCta = false,
  ...heading
}: Heading & {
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
      id={heading.id}
      aria-labelledby={`${heading.id}-titulo`}
      data-hide-mobile-cta={hideMobileCta ? "" : undefined}
      className={`${surface} ${sheet ? "sheet" : ""} pb-24 pt-20 md:pb-32 md:pt-28 ${className}`}
    >
      <div className="shell">
        <SectionHeading {...heading} />
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({ id, title, intro, align = "start", variant = "display" }: Heading) {
  if (variant === "label") {
    return (
      <div className="mb-14 md:mb-20">
        <h2 id={`${id}-titulo`} className="flex items-center gap-3 text-[1rem] font-semibold">
          <span aria-hidden="true" className="h-px w-10 bg-current" />
          {title}
        </h2>
        {intro && (
          <div data-split="lines" className="t-h2 mt-8 max-w-[17ch] text-[clamp(2.3rem,1rem+4.2vw,5.5rem)]">
            {intro}
          </div>
        )}
      </div>
    );
  }

  if (align === "center") {
    return (
      <div className="mx-auto mb-14 flex max-w-[52rem] flex-col items-center text-center md:mb-16">
        <h2 id={`${id}-titulo`} data-split="lines" className="t-h2">
          {title}
        </h2>
        {intro && (
          <div data-reveal="" className="t-lead mt-7 max-w-[46ch]" style={{ ["--i" as string]: 2 }}>
            {intro}
          </div>
        )}
      </div>
    );
  }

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
