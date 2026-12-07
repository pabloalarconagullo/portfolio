import { site } from "@content/site";

const phone = site.channels.find((c) => c.href.startsWith("tel:"));
const whatsapp = site.channels.find((c) => c.href.includes("wa.me"));

/**
 * Llamar, WhatsApp y correo. `lime`: «Llamar» en lima (sobre fondo oscuro). `quiet`: todos
 * secundarios, para cuando el botón principal de la pantalla es otro.
 */
export function ContactButtons({ lime = false, email = true, quiet = false }: { lime?: boolean; email?: boolean; quiet?: boolean }) {
  return (
    <div className={quiet ? "contents" : "flex flex-wrap gap-3"}>
      {phone && (
        <a href={phone.href} className={`btn ${quiet ? "btn-ghost" : lime ? "btn-lime" : "btn-primary"}`}>
          Llamar<span className={quiet ? "max-sm:sr-only" : ""}> · {phone.value}</span>
        </a>
      )}
      {whatsapp && (
        <a href={whatsapp.href} target="_blank" rel="noopener" className="btn btn-ghost">
          WhatsApp<span className="sr-only"> (se abre en otra pestaña)</span>
        </a>
      )}
      {email && site.email && (
        <a href={`mailto:${site.email}`} className="btn btn-ghost">
          Correo
        </a>
      )}
    </div>
  );
}
