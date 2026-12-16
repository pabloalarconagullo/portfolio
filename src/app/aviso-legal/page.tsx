import type { Metadata } from "next";

import { site } from "@content/site";
import { LegalPage } from "@/components/legal-page";
import { OrPending } from "@/components/pending";

export const metadata: Metadata = {
  title: "Aviso legal",
  alternates: { canonical: "/aviso-legal" },
};

export default function LegalNoticePage() {
  const phone = site.channels.find((c) => c.href.startsWith("tel:"));

  return (
    <LegalPage title="Aviso legal">
      <h2>Titular</h2>
      <p>
        En cumplimiento del artículo 10 de la Ley 34/2002, de servicios de la sociedad de la información y de comercio
        electrónico, estos son los datos del titular de esta web:
      </p>
      <ul>
        <li>
          Titular: <OrPending value={site.legal.owner} what="titular" />
        </li>
        <li>
          NIF: <OrPending value={site.legal.taxId} what="NIF" />
        </li>
        <li>
          Domicilio: <OrPending value={site.legal.address} what="dirección" />
        </li>
        <li>
          Correo: <a href={`mailto:${site.email}`}>{site.email}</a>
        </li>
        {phone && (
          <li>
            Teléfono: <a href={phone.href}>{phone.value}</a>
          </li>
        )}
      </ul>

      <h2>Objeto</h2>
      <p>Esta web presenta los proyectos y servicios de desarrollo web de su titular y sirve como vía de contacto.</p>

      <h2>Precios</h2>
      <p>
        Los precios se indican sin IVA y, junto a ellos, con el IVA incluido. El precio definitivo de cada encargo es el
        del presupuesto que aceptas antes de empezar.
      </p>

      <h2>Propiedad intelectual</h2>
      <p>
        El diseño, los textos y el código de esta web pertenecen a su titular. Los nombres y obras de terceros que se
        mencionan pertenecen a sus respectivos autores.
      </p>

      <h2>Responsabilidad</h2>
      <p>
        Las capturas muestran el estado de cada aplicación en el momento en que se tomaron y pueden no reflejar su
        versión actual. Las webs de ejemplo por sector son de negocios ficticios. Los enlaces a otras webs llevan a
        páginas que no controla el titular.
      </p>

      <h2>Ley aplicable</h2>
      <p>Esta web se rige por la ley española.</p>
    </LegalPage>
  );
}
