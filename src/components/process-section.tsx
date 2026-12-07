import { processSteps } from "@content/services";

import { Section } from "./section";

/**
 * Proceso de trabajo. Aquí la numeración sí es información: es una secuencia.
 * Se lee como una tabla: paso, qué hago y qué recibes. Sin efectos: es contenido para consultar.
 */
export function ProcessSection() {
  return (
    <Section
      id="proceso"
      theme="night"
      title="Cómo trabajo"
      intro="Cinco pasos, sin cajas negras: en cada uno sabes qué recibes y qué viene después."
    >
      <ol className="border-t border-line">
        {processSteps.map((step, i) => (
          <li
            key={step.title}
            className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-4 gap-y-3 border-b border-line py-8 md:grid-cols-12 md:gap-x-8 md:py-10"
          >
            <span aria-hidden="true" className="num pt-1 text-fg-2 md:col-span-1">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="t-h4 md:col-span-4 lg:col-span-3">
              <span className="sr-only">Paso {i + 1}: </span>
              {step.title}
            </h3>
            <p className="col-start-2 max-w-[44ch] text-fg-2 md:col-span-4 md:col-start-auto lg:col-span-5">
              {step.description}
            </p>
            <p className="col-start-2 text-[0.95rem] md:col-span-3 md:col-start-auto">
              <span className="block text-fg-2">Recibes</span>
              {step.outcome}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
