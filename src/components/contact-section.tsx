import type { Project } from "@content/projects";
import { homeServices } from "@content/home";
import { site } from "@content/site";

import { ContactForm } from "./contact-form";
import { Pending } from "./pending";

/** Bloque de contacto: formulario en su tarjeta y, al lado, los canales directos. */
export function ContactBlock({
  reference = null,
  plan = null,
}: {
  reference?: Project | null;
  /** Plan de precios desde el que llega la persona. */
  plan?: { value: string; label: string } | null;
}) {
  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
      <aside aria-label="Otras formas de contacto" className="flex flex-col gap-8 lg:order-1">
        <dl className="flex flex-col gap-6">
          <div>
            <dt className="t-label">Correo</dt>
            <dd className="mt-1.5 break-words text-[1.2rem] font-semibold">
              {site.email ? (
                <a href={`mailto:${site.email}`} className="link-line">
                  {site.email}
                </a>
              ) : (
                <Pending what="tu correo" />
              )}
            </dd>
          </div>
          {site.channels.map((channel) => (
            <div key={channel.href}>
              <dt className="t-label">{channel.label}</dt>
              <dd className="mt-1.5 text-[1.2rem] font-semibold">
                {channel.href.startsWith("http") ? (
                  <a href={channel.href} className="link-line" target="_blank" rel="noopener">
                    {channel.value}
                    <span className="sr-only"> (se abre en otra pestaña)</span>
                  </a>
                ) : (
                  <a href={channel.href} className="link-line">
                    {channel.value}
                  </a>
                )}
              </dd>
            </div>
          ))}
          {site.profiles.length > 0 && (
            <div>
              <dt className="t-label">Perfiles</dt>
              <dd className="mt-2.5 flex flex-wrap gap-2">
                {site.profiles.map((profile) => (
                  <a key={profile.href} href={profile.href} target="_blank" rel="noopener me" className="btn btn-ghost btn-sm">
                    {profile.label}
                    <span className="sr-only"> (se abre en otra pestaña)</span>
                  </a>
                ))}
              </dd>
            </div>
          )}
          {site.location && (
            <div>
              <dt className="t-label">Desde</dt>
              <dd className="mt-1.5 font-semibold">{site.location}</dd>
            </div>
          )}
        </dl>
        <ol className="flex flex-col gap-3 border-t border-line pt-6 text-fg-2">
          <li className="flex gap-3">
            <span aria-hidden="true" className="num font-bold text-fg">1</span>
            Me cuentas el problema con tus palabras.
          </li>
          <li className="flex gap-3">
            <span aria-hidden="true" className="num font-bold text-fg">2</span>
            Te respondo personalmente con preguntas o una primera propuesta.
          </li>
        </ol>
        <p className="-mt-4 text-sm text-fg-2">Tus datos solo se usan para contestarte.</p>
      </aside>
      <div className="rounded-[1.75rem] bg-surface p-6 ring-1 ring-line sm:p-8 lg:order-2 xl:p-12">
        <ContactForm
          email={site.email}
          services={[...homeServices.map((s) => s.title), "Mejorar mi web actual"]}
          budgets={site.contact.budgets}
          timelines={site.contact.timelines}
          reference={reference ? { value: reference.slug, label: reference.title } : null}
          plan={plan}
        />
      </div>
    </div>
  );
}
