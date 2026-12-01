import { processSteps } from "@content/services";

import { Section } from "./section";

/**
 * Proceso de trabajo. Aquí la numeración sí es información: es una secuencia.
 * En escritorio y con movimiento, el bloque se queda fijo mientras se hace scroll: la línea que
 * une los pasos se rellena y cada paso se enciende al llegar su turno (MotionEffects, `data-process`).
 * En móvil es una línea de tiempo vertical.
 */
export function ProcessSection() {
  return (
    <Section
      id="proceso"
      theme="night"
      title="Cómo trabajamos"
      intro="Cinco pasos, sin cajas negras: en cada uno sabes qué recibes y qué viene después."
    >
      <div data-process="">
        <div data-process-sticky="" className="relative">
          {/* Línea que une los nodos: vertical en móvil, horizontal en escritorio. */}
          <div aria-hidden="true" className="process-line bottom-8 left-[1.375rem] top-8 w-px xl:right-[calc((100%-8rem)/5-1.375rem)] xl:bottom-auto xl:top-[1.375rem] xl:h-px xl:w-auto">
            <span data-process-fill="" className="process-fill" />
          </div>
          <ol className="relative grid gap-12 xl:grid-cols-5 xl:gap-8">
            {processSteps.map((step, i) => (
              <li
                key={step.title}
                data-process-step=""
                className="process-step grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-5 xl:flex xl:flex-col"
                style={{ ["--i" as string]: i }}
              >
                <span
                  aria-hidden="true"
                  className="process-node num grid size-11 place-items-center rounded-full border border-line-strong bg-night text-[0.95rem] font-bold"
                >
                  {i + 1}
                </span>
                <div className="xl:mt-8">
                  <h3 className="t-h4 max-w-[16ch]">
                    <span className="sr-only">Paso {i + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[38ch] text-fg-2">{step.description}</p>
                  <p className="mt-5 border-l-2 border-lime pl-3 text-[0.95rem]">
                    <span className="text-fg-2">Recibes: </span>
                    {step.outcome}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
