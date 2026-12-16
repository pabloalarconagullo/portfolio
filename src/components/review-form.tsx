"use client";

import Link from "next/link";
import { useId } from "react";

import { MAIL_HINT, MailOpened, useMailForm } from "./use-mail-form";

/** Formulario corto de la revisión gratuita: web y nombre. Abre el correo con la petición escrita. */
export function ReviewForm({ email: to }: { email: string }) {
  const { errors, email, formProps } = useMailForm(to, "revision");
  const uid = useId();
  const id = (f: string) => `${uid}-${f}`;
  const err = (f: "nombre" | "sitio") =>
    errors[f] ? (
      <p id={`${id(f)}-error`} className="mt-1.5 text-[0.95rem] font-semibold text-[#ff9b9b] [.theme-paper_&]:text-[#b4232c]">
        {errors[f]}
      </p>
    ) : null;

  return (
    <form {...formProps} className="grid gap-5">
      <div>
        <label htmlFor={id("sitio")} className="mb-2 block font-semibold">
          Tu web
        </label>
        <input
          id={id("sitio")}
          name="sitio"
          inputMode="url"
          autoComplete="url"
          autoCapitalize="none"
          placeholder="minegocio.es"
          aria-invalid={!!errors.sitio}
          aria-describedby={errors.sitio ? `${id("sitio")}-error` : undefined}
          className="field"
        />
        {err("sitio")}
      </div>
      <div>
        <label htmlFor={id("nombre")} className="mb-2 block font-semibold">
          Nombre
        </label>
        <input
          id={id("nombre")}
          name="nombre"
          autoComplete="name"
          aria-invalid={!!errors.nombre}
          aria-describedby={errors.nombre ? `${id("nombre")}-error` : undefined}
          className="field"
        />
        {err("nombre")}
      </div>
      <div>
        <button type="submit" className="btn btn-lime">
          Pedir la revisión gratis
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
