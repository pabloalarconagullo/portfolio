/**
 * Tarifas: sección «Precios» de la portada, página /negocios y formulario de contacto.
 *
 * Son las mismas que la hoja de presentación en PDF (~/Documents/Malt/presentacion-pablo-alarcon.html).
 * Si cambias una cifra aquí, cámbiala también allí: el cliente ve las dos.
 *
 * Los importes van sin IVA y cada plan muestra debajo su total con IVA, porque a un consumidor
 * hay que enseñarle el precio final con impuestos.
 *
 * - `price: null` muestra «Hablemos» en lugar de una cifra.
 * - `featured: true` marca el plan como «Recomendado» (uno por grupo).
 * - Con un solo grupo no se muestra el selector de grupos.
 */

export type Plan = {
  id: string;
  name: string;
  description: string;
  /** Importe en euros. `null`: se acuerda tras hablar. */
  price: number | null;
  /** Periodo que se añade al precio, p. ej. «mes». */
  per?: string;
  /** Plazo de entrega o periodicidad, p. ej. «1 semana». */
  time?: string;
  features: string[];
  featured?: boolean;
};

export type PlanGroup = {
  id: string;
  label: string;
  plans: Plan[];
};

export const pricing = {
  /** Tipo de IVA que se suma a los importes (general, 21 %). */
  vatRate: 0.21,
  /**
   * Aclaración fiscal bajo los precios. Mientras sea `null` se muestra «Pendiente».
   */
  taxNote:
    "Los importes no incluyen IVA. Bajo cada precio tienes el total con el 21 % de IVA incluido, que es lo que pagas si contratas como particular." as string | null,
  /** Condiciones comunes, iguales que en el PDF. */
  terms: [
    "Pago: 50 % al empezar y 50 % al publicar.",
    "Una ronda de cambios incluida.",
    "Dominio .es aparte (unos 10 €/año).",
    "También puedo facturar a través de Malt.",
  ] as string[],
  groups: [
    {
      id: "webs",
      label: "Webs para negocios",
      plans: [
        {
          id: "web-basica",
          name: "Web básica",
          description: "Una página con lo esencial.",
          price: 350,
          time: "1 semana",
          features: [
            "Carta o servicios, horario y mapa",
            "Botones de llamar, WhatsApp y reservar o pedir cita",
            "Reseñas de Google",
            "Pensada primero para el móvil",
            "Aviso legal, privacidad y cookies",
          ],
        },
        {
          id: "web-completa",
          name: "Web completa",
          description: "Varias páginas y contenido editable.",
          price: 700,
          time: "2 semanas",
          featured: true,
          features: [
            "Todo lo de la web básica",
            "Varias páginas: servicios, carta, galería…",
            "Contenido que podéis cambiar vosotros",
            "Textos pensados para las búsquedas de vuestra zona",
            "Ficha de Google revisada y enlazada",
          ],
        },
        {
          id: "mantenimiento",
          name: "Mantenimiento",
          description: "Opcional: alojamiento, copias y cambios.",
          price: 20,
          per: "mes",
          time: "Pago mensual",
          features: [
            "Alojamiento de la web",
            "Copias de seguridad y actualizaciones",
            "Pequeños cambios de textos y fotos",
            "Sin permanencia",
          ],
        },
      ],
    },
  ] satisfies PlanGroup[] as PlanGroup[],
};

const euros = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

export function formatPrice(plan: Plan) {
  return plan.price === null ? "Hablemos" : euros.format(plan.price);
}

const eurosCents = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", minimumFractionDigits: 2 });

/** Total con IVA, p. ej. «423,50 €» (sin decimales si es exacto). `null` si el plan no tiene importe. */
export function formatPriceWithVat(plan: Plan) {
  if (plan.price === null) return null;
  const total = Math.round(plan.price * (1 + pricing.vatRate) * 100) / 100;
  return Number.isInteger(total) ? euros.format(total) : eurosCents.format(total);
}

/** Plan por id, con el nombre de su grupo (para el formulario de contacto). */
export function getPlan(id: string) {
  for (const group of pricing.groups) {
    const plan = group.plans.find((p) => p.id === id);
    if (plan) return { ...plan, group: group.label };
  }
  return undefined;
}

export function planLabel(plan: Plan & { group: string }) {
  const price = plan.price === null ? "" : ` (${formatPrice(plan)}${plan.per ? `/${plan.per}` : ""} + IVA)`;
  return `${plan.name} · ${plan.group}${price}`;
}
