import Image from "next/image";
import Link from "next/link";

import { getProject } from "@content/projects";
import { site } from "@content/site";

import { ContactButtons } from "./contact-buttons";

/**
 * Primera pantalla de la portada, para negocios: qué hago, para quién y desde cuánto, con
 * «Pide presupuesto» y el contacto directo. A la derecha, un collage de trabajo real: una web
 * publicada en un navegador y dos webs de ejemplo en el móvil.
 *
 * Un solo gesto al cargar: el titular abre su anchura (eje «wdth» de Archivo) y el collage se
 * monta pieza a pieza. Con «reducir movimiento», todo llega quieto.
 */
export function Hero() {
  const main = getProject(site.hero.work[0] ?? "");

  return (
    <section aria-labelledby="hero-titulo" className="hero theme-night lg:flex lg:min-h-svh lg:items-center">
      <div className="shell grid w-full gap-14 pb-20 pt-[calc(var(--header-h)+3rem)] md:pb-28 lg:grid-cols-12 lg:gap-x-8 lg:pt-[calc(var(--header-h)+4rem)]">
        <div className="lg:col-span-6 lg:self-center">
          <p className="t-label">
            {site.role}
            {site.location && ` en ${site.location}`}
          </p>

          <h1 id="hero-titulo" className="hero-title t-display mt-7 lg:text-[clamp(2.6rem,0.4rem+4vw,5rem)]">
            <span className="sr-only">{site.hero.headline}</span>
            <span aria-hidden="true">
              {site.hero.headlineLines.map((line) => (
                <span key={line} className="lg:block lg:whitespace-nowrap">
                  {line}{" "}
                </span>
              ))}
            </span>
          </h1>

          <p className="t-lead mt-8 max-w-[42ch]">{site.hero.intro}</p>

          <div data-hide-mobile-cta="" className="mt-10 flex flex-wrap gap-3">
            <Link href="/#contacto" className="btn btn-lime">
              Pide presupuesto
            </Link>
            <ContactButtons quiet email={false} />
          </div>
          <Link href="/#proyectos" className="link-line mt-6 inline-block py-2 font-semibold">
            Ver trabajos y ejemplos
          </Link>
        </div>

        <div className="relative lg:col-span-6 lg:self-center" aria-hidden="true">
          <div className="hero-collage">
            {main?.image && (
              <div className="hero-browser">
                <span className="hero-browser-bar">
                  <i />
                  <i />
                  <i />
                </span>
                <Image src={main.image.src} alt="" sizes="(min-width: 64rem) 45vw, 90vw" priority placeholder="blur" className="block h-auto w-full" />
              </div>
            )}
            <div className="hero-mobile hero-mobile-a">
              <Image src="/ejemplos/capturas/bar.webp" alt="" width={780} height={1688} sizes="11rem" priority className="h-auto w-full" />
            </div>
            <div className="hero-mobile hero-mobile-b">
              <Image src="/ejemplos/capturas/peluqueria.webp" alt="" width={780} height={1688} sizes="11rem" className="h-auto w-full" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
