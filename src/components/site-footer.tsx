import Link from "next/link";

import { site } from "@content/site";
import { navItems } from "@/lib/nav";

/**
 * Pie: una última llamada a gran tamaño («Hablemos», que se ensancha con el scroll y lleva al
 * contacto), el correo y la navegación. El nombre a todo el ancho ya está en el hero: aquí no se repite.
 */
export function SiteFooter() {
  return (
    <footer className="theme-night relative overflow-hidden border-t border-line pb-24 pt-14 sm:pb-10 sm:pt-20 md:pt-28">
      <div className="shell">
        <p className="t-lead max-w-[34ch]">¿Tienes un negocio y quieres que te encuentren?</p>
        <Link
          href="/contacto"
          className="group mt-6 block w-fit max-w-full text-white transition-colors duration-300 hover:text-lime focus-visible:text-lime"
        >
          <span data-stretch="" className="wordmark block text-[clamp(3.5rem,15vw,15rem)]">
            Hablemos
          </span>
          <span className="sr-only">: empezar un proyecto</span>
        </Link>
        <div data-hide-mobile-cta="" className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href="/contacto" className="btn btn-lime">
            Pide presupuesto
          </Link>
          {site.email && (
            <a href={`mailto:${site.email}`} className="link-line py-2 text-[1.1rem] font-semibold">
              {site.email}
            </a>
          )}
        </div>
      </div>

      <div className="shell mt-12 grid gap-10 sm:mt-20 border-t border-line pt-10 md:mt-28 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="max-w-[30ch]">
          <p className="font-bold">{site.name ?? "Portfolio"}</p>
          <p className="mt-1 text-fg-2">
            {site.role}
            {site.location && `. ${site.location}`}
          </p>
        </div>
        <nav aria-label="Pie de página" className="grid grid-cols-2 gap-x-12 gap-y-8 text-[0.95rem] sm:grid-cols-3 md:gap-x-16">
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link href={item.href} className="footer-link inline-block py-1.5">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="flex flex-col">
            <li>
              <Link href="/negocios" className="footer-link inline-block py-1.5">
                Webs para negocios
              </Link>
            </li>
            <li>
              <Link href="/proyectos" className="footer-link inline-block py-1.5">
                Todos los proyectos
              </Link>
            </li>
            {site.profiles.map((profile) => (
              <li key={profile.href}>
                <a href={profile.href} target="_blank" rel="noopener me" className="footer-link inline-block py-1.5">
                  {profile.label}
                  <span className="sr-only"> (se abre en otra pestaña)</span>
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex flex-col text-fg-2">
            <li>
              <Link href="/aviso-legal" className="footer-link inline-block py-1.5">
                Aviso legal
              </Link>
            </li>
            <li>
              <Link href="/privacidad" className="footer-link inline-block py-1.5">
                Privacidad
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="shell mt-12 flex flex-wrap justify-between gap-4 text-sm text-fg-2">
        <p>
          © {new Date().getFullYear()} {site.legal.owner ?? site.name ?? "Portfolio"}
        </p>
        <p>Diseñado y programado a mano.</p>
      </div>
    </footer>
  );
}
