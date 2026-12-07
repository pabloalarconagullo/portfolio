import type { ReactNode } from "react";

type Heading = {
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  /**
   * `start`: título y entradilla en la misma columna. `split`: la entradilla al lado del título
   * (para cuando es un índice o algo que se consulta junto a él). `center`: todo centrado.
   */
  align?: "start" | "split" | "center";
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
          <div className="t-h2 mt-8 max-w-[17ch]">
            {intro}
          </div>
        )}
      </div>
    );
  }

  if (align === "center") {
    return (
      <div className="mx-auto mb-14 flex max-w-[52rem] flex-col items-center text-center md:mb-16">
        <h2 id={`${id}-titulo`} className="t-h2">
          {title}
        </h2>
        {intro && (
          <div className="t-lead mt-7 max-w-[46ch]">
            {intro}
          </div>
        )}
      </div>
    );
  }

  if (align === "split") {
    return (
      <div className="mb-14 grid gap-10 md:mb-20 lg:grid-cols-12 lg:items-end lg:gap-8">
        <h2 id={`${id}-titulo`} className="t-h2 max-w-[14ch] lg:col-span-6">
          {title}
        </h2>
        {intro && <div className="lg:col-span-5 lg:col-start-8">{intro}</div>}
      </div>
    );
  }

  // Título y entradilla en la misma columna: se leen de una vez, en el orden en que se escriben.
  return (
    <div className="mb-14 md:mb-20">
      <h2 id={`${id}-titulo`} className="t-h2 max-w-[14ch]">
        {title}
      </h2>
      {intro && <div className="t-lead mt-6 max-w-[46ch]">{intro}</div>}
    </div>
  );
}
