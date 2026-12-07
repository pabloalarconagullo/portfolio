"use client";

import Link from "next/link";
import { useActionState, useEffect, useId, useRef } from "react";

import { sendContact } from "@/app/actions";
import { REVIEW, type ContactState } from "@/lib/contact";

/**
 * Formulario corto de la revisión gratuita: nombre, correo y web. Usa el mismo envío que el
 * de presupuesto (con `motivo` = revisión), así que tampoco finge el envío sin credenciales.
 */
export function ReviewForm({ email }: { email: string | null }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, { status: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLParagraphElement>(null);
  const uid = useId();

  useEffect(() => {
    if (state.status === "invalid") formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
    else if (state.status !== "idle") resultRef.current?.focus();
  }, [state]);

  if (state.status === "sent") {
    return (
      <p ref={resultRef} tabIndex={-1} role="status" className="rounded-[0.6rem] bg-lime p-6 text-[1.1rem] font-semibold text-ink">
        Recibido. Te escribo en 48 horas laborables con lo que mejoraría.
      </p>
    );
  }

  const values = state.status === "idle" ? {} : state.values;
  const errors = state.status === "invalid" ? state.errors : {};
  const id = (f: string) => `${uid}-${f}`;
  const err = (f: "nombre" | "email" | "sitio" | "privacidad") =>
    errors[f] ? (
      <p id={`${id(f)}-error`} className="mt-1.5 text-[0.95rem] font-semibold text-[#ff9b9b] [.theme-paper_&]:text-[#b4232c]">
        {errors[f]}
      </p>
    ) : null;

  return (
    <form ref={formRef} action={action} noValidate className="grid gap-5">
      <input type="hidden" name="motivo" value={REVIEW} />
      {(state.status === "not_configured" || state.status === "error") && (
        <p ref={resultRef} tabIndex={-1} role="alert" className="rounded-[0.6rem] border border-line-strong p-4 font-semibold">
          {state.status === "not_configured"
            ? "El envío aún no está conectado: no se ha enviado nada."
            : "No se ha podido enviar. Inténtalo de nuevo en unos minutos."}
          {email && (
            <>
              {" "}
              Escríbeme a{" "}
              <a href={`mailto:${email}?subject=${encodeURIComponent(REVIEW)}&body=${encodeURIComponent(values.sitio ?? "")}`} className="link-line">
                {email}
              </a>
              .
            </>
          )}
        </p>
      )}
      <div>
        <label htmlFor={id("sitio")} className="mb-2 block font-semibold">
          Tu web
        </label>
        <input
          id={id("sitio")}
          name="sitio"
          inputMode="url"
          autoComplete="url"
          placeholder="minegocio.es"
          defaultValue={values.sitio}
          aria-invalid={!!errors.sitio}
          aria-describedby={errors.sitio ? `${id("sitio")}-error` : undefined}
          className="field"
        />
        {err("sitio")}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={id("nombre")} className="mb-2 block font-semibold">
            Nombre
          </label>
          <input
            id={id("nombre")}
            name="nombre"
            autoComplete="name"
            defaultValue={values.nombre}
            aria-invalid={!!errors.nombre}
            aria-describedby={errors.nombre ? `${id("nombre")}-error` : undefined}
            className="field"
          />
          {err("nombre")}
        </div>
        <div>
          <label htmlFor={id("email")} className="mb-2 block font-semibold">
            Correo
          </label>
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={values.email}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${id("email")}-error` : undefined}
            className="field"
          />
          {err("email")}
        </div>
      </div>
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label>
          Web
          <input name="web" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div>
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            name="privacidad"
            value="si"
            // Tras un error de otro campo, la casilla sigue marcada (React vacía el formulario al enviarlo).
            key={state.status}
            defaultChecked={state.status !== "idle" && !errors.privacidad}
            aria-invalid={!!errors.privacidad}
            aria-describedby={errors.privacidad ? `${id("privacidad")}-error` : undefined}
            className="mt-0.5 size-5 shrink-0 accent-[var(--lime)]"
          />
          <span className="text-[0.95rem]">
            Acepto que uses estos datos solo para responderme, según la{" "}
            <Link href="/privacidad" className="link-line">
              política de privacidad
            </Link>
            .
          </span>
        </label>
        {err("privacidad")}
      </div>
      <div>
        <button type="submit" className="btn btn-lime" disabled={pending}>
          {pending ? "Enviando…" : "Pedir la revisión gratis"}
        </button>
      </div>
    </form>
  );
}
