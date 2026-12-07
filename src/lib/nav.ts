export const navItems = [
  { href: "/#proyectos", id: "proyectos", label: "Proyectos" },
  { href: "/#servicios", id: "servicios", label: "Servicios" },
  { href: "/#precios", id: "precios", label: "Precios" },
  { href: "/#proceso", id: "proceso", label: "Proceso" },
  { href: "/#sobre-mi", id: "sobre-mi", label: "Sobre mí" },
  { href: "/#contacto", id: "contacto", label: "Contacto" },
] as const;

/**
 * Menú de la cabecera: más corto que el del pie. «Proceso» y «Sobre mí» siguen en la portada y
 * en el pie; arriba se deja sitio a la página para negocios locales.
 */
export const headerNavItems = [
  { href: "/#proyectos", id: "proyectos", label: "Proyectos" },
  { href: "/#servicios", id: "servicios", label: "Servicios" },
  { href: "/#precios", id: "precios", label: "Precios" },
  { href: "/negocios", id: "negocios", label: "Para negocios" },
  { href: "/#contacto", id: "contacto", label: "Contacto" },
] as const;
