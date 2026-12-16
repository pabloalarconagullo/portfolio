import type { Metadata } from "next";

import { site } from "@content/site";
import { LegalPage } from "@/components/legal-page";
import { OrPending } from "@/components/pending";

export const metadata: Metadata = {
  title: "Política de privacidad",
  alternates: { canonical: "/privacidad" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Política de privacidad">
      <h2>Responsable</h2>
      <p>
        <OrPending value={site.legal.owner} what="titular" />, con NIF <OrPending value={site.legal.taxId} what="NIF" /> y
        domicilio en <OrPending value={site.legal.address} what="dirección" />. Correo:{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>Qué datos se tratan y para qué</h2>
      <p>
        Los formularios de esta web no envían ni guardan nada: preparan un mensaje y abren tu programa de correo. Tus datos
        me llegan solo si decides enviar ese correo, o si me llamas o me escribes por WhatsApp. Los uso para responderte y,
        si lo pides, prepararte un presupuesto.
      </p>

      <h2>Base jurídica</h2>
      <p>
        Atender tu solicitud antes de un posible contrato (artículo 6.1.b del Reglamento general de protección de datos).
        Sin esos datos no puedo contestarte.
      </p>

      <h2>Conservación</h2>
      <p>
        Mientras dure la comunicación y, después, el tiempo necesario para atender posibles responsabilidades legales.
      </p>

      <h2>Destinatarios</h2>
      <p>
        No cedo tus datos a terceros, salvo obligación legal. Los proveedores de correo y de alojamiento de esta web
        (Cloudflare) pueden tratarlos para prestar su servicio; Cloudflare trata la dirección IP de las visitas para
        servir las páginas y protegerlas. Si me escribes por WhatsApp, se aplica también su política de privacidad. Algunos
        de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo.
      </p>

      <h2>Tus derechos</h2>
      <p>
        Puedes pedir acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo al correo indicado
        arriba, y reclamar ante la Agencia Española de Protección de Datos (aepd.es). No tomo decisiones automatizadas con
        tus datos.
      </p>

      <h2>Cookies</h2>
      <p>Esta web no usa cookies de análisis ni de publicidad.</p>
    </LegalPage>
  );
}
