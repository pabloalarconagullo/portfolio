import Link from "next/link";

import { site } from "@content/site";
import { navItems } from "@/lib/nav";

export function SiteFooter() {
  return (
    <footer className="theme-night relative overflow-hidden pb-28 pt-20 sm:pb-10 md:pt-24">
      <div className="shell grid gap-12 md:grid-cols-[minmax(0,1fr)_auto] md:gap-20">
        <div>
          <p className="t-h3 max-w-[14ch]">¿Tienes un problema que merece su propia herramienta?</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <span data-magnetic="" className="inline-block">
              <Link href="/contacto" className="btn btn-lime">
                Empezar un proyecto
              </Link>
            </span>
            {site.email && (
              <a href={`mailto:${site.email}`} className="link-line py-2 font-semibold">
                {site.email}
              </a>
            )}
          </div>
        </div>
        <nav aria-label="Pie de página" className="grid grid-cols-2 gap-x-12 gap-y-8 text-[0.95rem] sm:grid-cols-3 md:gap-x-14">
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

      {site.name && (
        // Firma gigante: decorativa (el nombre ya está en la cabecera); el scroll la ensancha.
        <p
          aria-hidden="true"
          data-stretch=""
          className="wordmark mt-20 select-none text-center text-[11.4vw] text-white md:mt-24"
        >
          {site.name}
        </p>
      )}

      <div className="shell mt-10 flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-sm text-fg-2">
        <p>
          © {new Date().getFullYear()} {site.legal.owner ?? site.name ?? "Portfolio"}
          {site.location && `. ${site.location}`}
        </p>
        <p>Diseñado y programado a mano.</p>
      </div>
    </footer>
  );
}
