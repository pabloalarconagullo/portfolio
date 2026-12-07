"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { headerNavItems as navItems } from "@/lib/nav";

import { Logo } from "./logo";

/**
 * Cabecera flotante: el sello y el nombre a la izquierda y, a la derecha, un «dock» oscuro
 * translúcido con la navegación y la llamada a la acción. Se lee igual sobre las secciones
 * oscuras y sobre las claras. Se aparta al bajar y vuelve al subir.
 */
export function SiteHeader({ name }: { name: string | null }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 520);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sección visible en la portada, para marcarla en la navegación.
  useEffect(() => {
    if (pathname !== "/") return;
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      io.disconnect();
      setActive(null);
    };
  }, [pathname]);

  // Menú móvil: Esc cierra, el foco entra en el panel y vuelve al botón.
  useEffect(() => {
    if (!open) return;
    const toggle = document.getElementById("menu-toggle");
    document.querySelector<HTMLElement>("#menu-movil a")?.focus();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      data-hidden={hidden && !open ? "" : undefined}
      className="site-header fixed inset-x-0 top-0 z-50 text-white"
      style={{ viewTransitionName: "site-header" }}
    >
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:rounded-full focus:bg-lime focus:px-4 focus:py-2 focus:text-ink"
      >
        Saltar al contenido
      </a>
      <div className="shell flex h-[var(--header-h)] items-center justify-between gap-4 pt-3">
        <Link
          href="/"
          onClick={close}
          className="dock flex min-h-12 items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-[1rem] font-bold tracking-[-0.02em]"
        >
          <Logo className="size-9 shrink-0" />
          {name ?? <span className="pending">Pendiente: tu nombre</span>}
        </Link>

        <div className="dock flex min-h-12 items-center gap-1 rounded-full p-1.5">
          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center text-[0.95rem]">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    aria-current={active === item.id ? "true" : pathname === item.href ? "page" : undefined}
                    className={`inline-flex min-h-9 items-center rounded-full px-3.5 font-medium transition-colors xl:px-4 ${
                      active === item.id || pathname === item.href ? "bg-white/12 text-white" : "text-white/75 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link href="/contacto" onClick={close} className="btn btn-lime btn-sm hidden sm:inline-flex">
            Empezar un proyecto
          </Link>
          <button
            id="menu-toggle"
            type="button"
            className="inline-flex min-h-9 items-center gap-2 rounded-full px-4 font-semibold lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true" className="relative block h-2.5 w-4">
              <span
                className={`absolute left-0 h-[2px] w-4 rounded bg-current transition-transform duration-300 ${
                  open ? "top-1 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-[2px] w-4 rounded bg-current transition-transform duration-300 ${
                  open ? "top-1 -rotate-45" : "top-2"
                }`}
              />
            </span>
            {open ? "Cerrar" : "Menú"}
          </button>
        </div>
      </div>

      <div
        id="menu-movil"
        data-lenis-prevent=""
        hidden={!open}
        className="theme-night fixed inset-x-0 bottom-0 top-0 -z-10 overflow-y-auto pt-[calc(var(--header-h)+1.5rem)] lg:hidden"
      >
        <nav aria-label="Menú móvil" className="shell flex min-h-full flex-col pb-10">
          <ul className="flex flex-col">
            {navItems.map((item, i) => (
              <li key={item.id} className="menu-item border-b border-line" style={{ ["--i" as string]: i }}>
                <Link
                  href={item.href}
                  onClick={close}
                  className="t-wide block py-4 text-[clamp(2.2rem,9vw,3.5rem)] font-extrabold leading-none tracking-[-0.05em] [--wdth:122] hover:text-volt-soft"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="menu-item mt-auto pt-10" style={{ ["--i" as string]: navItems.length }}>
            <Link href="/contacto" onClick={close} className="btn btn-lime w-full">
              Empezar un proyecto
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
