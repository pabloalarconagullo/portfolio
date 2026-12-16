"use client";

import Link from "next/link";
import { useId, useState } from "react";

import { MAX_MESSAGE, type ContactField } from "@/lib/contact";

import { MAIL_HINT, MailOpened, useMailForm } from "./use-mail-form";

type Option = { value: string; label: string };

export function ContactForm({
  email: to,
  services,
  budgets,
  timelines,
  reference,
  plan,
}: {
  email: string;
  services: string[];
  budgets: string[];
  timelines: string[];
  /** Proyecto desde el que llega la persona («Quiero algo así»). */
  reference: Option | null;
  /** Plan de precios elegido («Elegir este plan»). */
  plan: Option | null;
}) {
  const { errors, email, formProps } = useMailForm(to, "presupuesto");
  const [linked, setLinked] = useState(reference);
  const [chosenPlan, setChosenPlan] = useState(plan);
  const uid = useId();
  const fieldId = (f: string) => `${uid}-${f}`;
  const describe = (f: ContactField) => (errors[f] ? `${fieldId(f)}-error` : undefined);

  return (
    <form {...formProps} className="flex flex-col gap-6">
      <p className="text-fg-2">Solo hacen falta tu nombre y tu caso. Lo demás puedes dejarlo en blanco.</p>
      {linked && (
        <div className="flex flex-wrap items-center gap-3 rounded-[0.85rem] bg-lime px-4 py-3 text-ink">
          <input type="hidden" name="proyecto" value={linked.label} />
          <span>
            Quieres algo como <strong>{linked.label}</strong>.
          </span>
          <button type="button" onClick={() => setLinked(null)} className="underline underline-offset-2">
            Quitar referencia
          </button>
        </div>
      )}

      {chosenPlan && (
        <div className="flex flex-wrap items-center gap-3 rounded-[0.85rem] bg-lime px-4 py-3 text-ink">
          <input type="hidden" name="plan" value={chosenPlan.label} />
          <span>
            Te interesa el plan <strong>{chosenPlan.label}</strong>.
          </span>
          <button type="button" onClick={() => setChosenPlan(null)} className="underline underline-offset-2">
            Quitar plan
          </button>
        </div>
      )}

      <Field id={fieldId("nombre")} label="Nombre" error={errors.nombre}>
        <input
          id={fieldId("nombre")}
          name="nombre"
          autoComplete="name"
          required
          aria-invalid={!!errors.nombre}
          aria-describedby={describe("nombre")}
          className="field"
        />
      </Field>

      <Choices legend="Qué necesitas" name="tipo" options={[...services, "Otra cosa"]} />

      <div className={`grid gap-6 ${budgets.length > 0 ? "lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]" : ""}`}>
        {budgets.length > 0 && (
          <Choices legend="Presupuesto aproximado" name="presupuesto" options={budgets} />
        )}
        <Field id={fieldId("plazo")} label="Plazo">
          <Select id={fieldId("plazo")} name="plazo" options={timelines} />
        </Field>
      </div>

      <Field id={fieldId("mensaje")} label="Cuéntame tu caso" error={errors.mensaje}>
        <textarea
          id={fieldId("mensaje")}
          name="mensaje"
          rows={6}
          required
          minLength={20}
          maxLength={MAX_MESSAGE}
          aria-invalid={!!errors.mensaje}
          aria-describedby={[`${fieldId("mensaje")}-hint`, describe("mensaje")].filter(Boolean).join(" ")}
          className="field resize-y"
        />
        <p id={`${fieldId("mensaje")}-hint`} className="mt-1.5 text-sm text-fg-2">
          Qué negocio tienes, qué te gustaría tener y para cuándo.
        </p>
      </Field>

      <div>
        <button type="submit" className="btn btn-lime w-full sm:w-auto sm:min-w-56">
          Pedir presupuesto
        </button>
        <p className="mt-3 text-sm text-fg-2">
          {MAIL_HINT}{" "}
          <Link href="/privacidad" className="link-line">
            Privacidad
          </Link>
        </p>
      </div>
      {email && <MailOpened email={email} />}
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-semibold">
        {label}
      </label>
      {children}
      {error && <FieldError id={`${id}-error`} text={error} />}
    </div>
  );
}

function FieldError({ id, text }: { id: string; text: string }) {
  return (
    <p id={id} className="mt-1.5 text-[0.95rem] font-semibold text-[#ff9b9b] [.theme-paper_&]:text-[#b4232c]">
      {text}
    </p>
  );
}

function Select({ id, name, options }: { id: string; name: string; options: string[] }) {
  return (
    <select id={id} name={name} defaultValue="" className="field">
      <option value="">Elige una opción</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

/** Grupo de opciones en píldora (radios). Es opcional: se puede enviar sin elegir ninguna. */
function Choices({ legend, name, options }: { legend: string; name: string; options: string[] }) {
  return (
    <fieldset>
      <legend className="mb-3 font-semibold">
        {legend}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="choice">
            <input type="radio" name={name} value={o} />
            <span>{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
