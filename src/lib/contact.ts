export const contactFields = ["nombre", "sitio", "tipo", "presupuesto", "plazo", "proyecto", "plan", "mensaje"] as const;

export type ContactField = (typeof contactFields)[number];
export type ContactValues = Partial<Record<ContactField, string>>;
export type ContactErrors = Partial<Record<ContactField, string>>;

/** `presupuesto`: cuéntame tu caso. `revision`: revisión gratuita, que pide la web y no exige mensaje. */
export type ContactKind = "presupuesto" | "revision";

/**
 * Tope del mensaje. Los enlaces `mailto:` largos se cortan o no se abren en algunos programas
 * (en Windows, a partir de unos 2.000 caracteres ya codificados).
 */
export const MAX_MESSAGE = 1000;

/** Dirección de una web, con o sin https:// (minegocio.es, www.minegocio.es/carta). */
const SITE = /^(https?:\/\/)?[^\s/@]+\.[a-z]{2,}(\/\S*)?$/i;

export function readValues(form: FormData): ContactValues {
  const values: ContactValues = {};
  for (const field of contactFields) {
    const raw = form.get(field);
    if (typeof raw === "string" && raw.trim()) values[field] = raw.trim().slice(0, MAX_MESSAGE);
  }
  return values;
}

export function validate(values: ContactValues, kind: ContactKind): ContactErrors {
  const errors: ContactErrors = {};
  if (!values.nombre) errors.nombre = "Escribe tu nombre.";
  if (kind === "revision") {
    if (!values.sitio) errors.sitio = "Escribe la dirección de tu web.";
    else if (!SITE.test(values.sitio)) errors.sitio = "Revisa la dirección: por ejemplo, minegocio.es.";
  } else if (!values.mensaje) errors.mensaje = "Cuéntame brevemente qué necesitas.";
  else if (values.mensaje.length < 20) errors.mensaje = "Añade un poco más de detalle (al menos 20 caracteres).";
  return errors;
}

const fieldLabels: Record<ContactField, string> = {
  nombre: "Nombre",
  sitio: "Web",
  tipo: "Qué necesito",
  presupuesto: "Presupuesto orientativo",
  plazo: "Plazo",
  proyecto: "Quiero algo como",
  plan: "Plan",
  mensaje: "Mensaje",
};

/** Correo listo para enviar: asunto, texto y el enlace `mailto:` que abre el programa de correo. */
export function composeEmail(to: string, values: ContactValues, kind: ContactKind) {
  const subject =
    kind === "revision" ? `Revisión gratuita de mi web: ${values.sitio}` : `Solicitud de presupuesto: ${values.nombre}`;
  const body = contactFields
    .filter((f) => values[f] && f !== "mensaje")
    .map((f) => `${fieldLabels[f]}: ${values[f]}`)
    .concat(values.mensaje ? ["", values.mensaje] : [])
    .join("\n");
  // En un mailto los saltos de línea van como CRLF (RFC 6068).
  const href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\r?\n/g, "\r\n"))}`;
  return { to, subject, body, href };
}
