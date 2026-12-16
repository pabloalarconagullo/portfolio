"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

import { composeEmail, readValues, validate, type ContactErrors, type ContactKind } from "@/lib/contact";

type Email = ReturnType<typeof composeEmail>;

/**
 * Envío de los formularios de la web: comprueba los datos y abre el programa de correo del
 * visitante con el mensaje ya escrito. La web no recibe ni guarda nada, y nunca dice «enviado»:
 * quien lo envía es la persona, desde su correo.
 */
export function useMailForm(to: string, kind: ContactKind) {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [email, setEmail] = useState<Email | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Tras un intento con errores, el foco va al primer campo que hay que corregir.
  useEffect(() => {
    if (Object.keys(errors).length > 0) formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
  }, [errors]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const values = readValues(new FormData(e.currentTarget));
    const found = validate(values, kind);
    setErrors(found);
    if (Object.keys(found).length > 0) return setEmail(null);
    const next = composeEmail(to, values, kind);
    setEmail(next);
    window.location.href = next.href;
  };

  return {
    errors,
    email,
    // `action` es el respaldo sin JavaScript: el navegador abre el correo con los campos tal cual.
    formProps: { ref: formRef, onSubmit, noValidate: true, action: `mailto:${to}`, method: "post", encType: "text/plain" },
  } as const;
}

/** Aviso tras abrir el correo, con salida para quien no tiene un programa de correo configurado. */
export function MailOpened({ email }: { email: Email }) {
  const ref = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState<"no" | "si" | "error">("no");

  useEffect(() => {
    ref.current?.focus();
  }, [email]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`Para: ${email.to}\nAsunto: ${email.subject}\n\n${email.body}`);
      setCopied("si");
    } catch {
      setCopied("error");
    }
  };

  return (
    <div ref={ref} tabIndex={-1} role="status" className="rounded-[0.85rem] border border-line-strong p-5">
      <p className="font-semibold">Falta un paso: pulsa «Enviar» en tu correo.</p>
      <p className="mt-2 text-fg-2">
        El mensaje ya va escrito y dirigido a {email.to}. Si no se ha abierto nada,{" "}
        <a href={email.href} className="link-line font-semibold text-fg">
          abre el correo
        </a>{" "}
        o copia el mensaje y pégalo donde prefieras.
      </p>
      <button type="button" onClick={copy} className="btn btn-ghost btn-sm mt-4">
        {copied === "si" ? "Mensaje copiado" : "Copiar el mensaje"}
      </button>
      {copied === "error" && <p className="mt-3">Tu navegador no deja copiar. Escríbeme a {email.to}.</p>}
    </div>
  );
}

/** Qué va a pasar al pulsar el botón, dicho antes de pulsarlo. */
export const MAIL_HINT = "Se abrirá tu correo con el mensaje escrito; solo tendrás que enviarlo.";
