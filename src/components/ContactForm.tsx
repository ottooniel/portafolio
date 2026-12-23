"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { secondaryClass } from "./Actions";
import { CopyIcon } from "./copy";

type Status = "idle" | "sending" | "sent" | "error";
type Field = "name" | "email" | "message";

type Copy = {
  fields: Record<Field, { label: string; error: string }>;
  submit: string;
  sending: string;
  retry: string;
  cancel: string;
  sent: string;
  again: string;
  // El correo va entre las dos partes del texto, como enlace.
  error: [string, string];
};

// La regla de los navegadores para `type="email"`, con un punto obligatorio en el dominio. Solo admite ASCII:
// Formspree acepta "bolaños@…" y responde que todo salió bien, pero luego no puede enviar el aviso.
const emailPattern = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/i;

// En el orden del formulario: el foco va al primero que falle.
const rules: [Field, (value: string) => boolean][] = [
  ["name", (value) => value !== ""],
  ["email", (value) => emailPattern.test(value)],
  ["message", (value) => value.length >= 10],
];

// Con mala señal, `fetch` puede quedarse esperando varios minutos con el formulario bloqueado.
const timeoutMs = 20_000;

// Formspree valida el correo con más rigor que `rules`. Si lo rechaza, reintentar no sirve: hay que corregirlo.
async function rejectedEmail(response: Response) {
  const body: { errors?: { field?: string }[] } | null = await response.json().catch(() => null);
  return Boolean(body?.errors?.some((error) => error.field === "email"));
}

export default function ContactForm({
  copy,
  mailto,
  onCancel,
  onFinish,
}: {
  copy: Copy;
  mailto: string;
  onCancel: () => void;
  onFinish: () => void;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [invalid, setInvalid] = useState<Field[]>([]);
  const formRef = useRef<HTMLFormElement>(null);
  const submit = useRef<HTMLButtonElement>(null);
  const again = useRef<HTMLButtonElement>(null);
  const sending = status === "sending";

  // Al terminar el envío, el control que tenía el foco se deshabilitó o ya no está: el foco quedó en el
  // formulario o en algo que lo contiene (`body` o `main`). Si la persona siguió en otra parte, no se le mueve.
  function finish(next: "sent" | "error") {
    const active = document.activeElement;
    const form = formRef.current;
    const lost = !active || active.contains(form) || form?.contains(active);
    flushSync(() => {
      setStatus(next);
      onFinish();
    });
    if (lost) (next === "sent" ? again : submit).current?.focus();
  }

  function showInvalid(form: HTMLFormElement, failed: Field[]) {
    // Con los mensajes ya pintados, el lector de pantalla lee el del campo que recibe el foco.
    flushSync(() => {
      setInvalid(failed);
      setStatus("idle");
    });
    const first = form.querySelector<HTMLElement>(`[name="${failed[0]}"]`);
    first?.focus();
    // `focus` no mueve la página si el campo ya se ve, aunque el encabezado tape su etiqueta.
    first?.scrollIntoView({ block: "nearest" });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const failed = rules.filter(([name, valid]) => !valid(String(data.get(name)).trim())).map(([name]) => name);
    if (failed.length) {
      showInvalid(form, failed);
      return;
    }
    setInvalid([]);
    setStatus("sending");
    try {
      const id = process.env.NEXT_PUBLIC_FORMSPREE_ID;
      if (!id) throw new Error("Falta NEXT_PUBLIC_FORMSPREE_ID");
      const response = await fetch(`https://formspree.io/f/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (!response.ok && (await rejectedEmail(response))) {
        flushSync(onFinish);
        showInvalid(form, ["email"]);
        return;
      }
      if (!response.ok) throw new Error(`Formspree respondió ${response.status}`);
      form.reset();
      finish("sent");
    } catch {
      finish("error");
    }
  }

  const fieldProps = (name: Field) => {
    const failed = invalid.includes(name);
    return {
      id: `contact-${name}`,
      name,
      required: true,
      readOnly: sending,
      "aria-invalid": failed,
      "aria-describedby": failed ? `contact-${name}-error` : undefined,
      onChange: () => failed && setInvalid(invalid.filter((other) => other !== name)),
      // `scroll-mt-32`: deja sitio para el encabezado fijo y la etiqueta.
      // 16 px también en móvil: con menos, iOS hace zoom.
      className: `block w-full scroll-mt-32 rounded-xl border bg-obs px-4 py-3 text-[16px] leading-[1.6] text-ink ${failed ? "border-danger" : "border-white/38"}`,
    };
  };

  const field = (name: Field, control: React.ReactNode, className = "") => (
    <div className={`transition-opacity duration-200 ${sending ? "opacity-60" : ""} ${className}`}>
      <label htmlFor={`contact-${name}`} className="mono-meta mb-1.5 block text-soft">
        {copy.fields[name].label}
      </label>
      {control}
      {/* La región existe desde el inicio: así se anuncia cada error, no solo el del campo con el foco. */}
      <p id={`contact-${name}-error`} aria-live="polite" className="text-[13px] leading-[1.6] text-danger-text">
        {invalid.includes(name) && <span className="block pt-1.5">{copy.fields[name].error}</span>}
      </p>
    </div>
  );

  return (
    <>
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        hidden={status === "sent"}
        aria-busy={sending}
        className="relative grid scheme-dark grid-cols-1 gap-4 sm:grid-cols-2"
      >
        {field("name", <input type="text" autoComplete="name" {...fieldProps("name")} />)}
        {field("email", <input type="email" autoComplete="email" {...fieldProps("email")} />)}
        {field("message", <textarea rows={4} {...fieldProps("message")} />, "sm:col-span-2")}
        {/* Trampa para bots: fuera de pantalla, sin foco y oculta a lectores de pantalla. */}
        <input
          name="_gotcha"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] size-px"
        />
        <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
          {/* Ancho fijo: cabe el texto más largo y no cambia entre estados. */}
          <button
            ref={submit}
            type="submit"
            disabled={sending}
            className="inline-flex min-h-12 w-[156px] items-center justify-center gap-2 rounded-full bg-bone ui font-semibold text-obs transition-colors duration-200 hover:bg-white disabled:cursor-progress forced-colors:border"
          >
            {sending && (
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="size-4 animate-loader fill-none stroke-[1.75]"
              >
                <circle cx="8" cy="8" r="6.5" className="stroke-obs/20" />
                <path d="M8 1.5a6.5 6.5 0 0 1 6.5 6.5" strokeLinecap="round" className="stroke-obs" />
              </svg>
            )}
            {sending ? copy.sending : status === "error" ? copy.retry : copy.submit}
            {!sending && <span aria-hidden="true">→</span>}
          </button>
          <button
            type="button"
            disabled={sending}
            onClick={onCancel}
            className="min-h-11 px-3 text-[14px] text-soft underline underline-offset-4 transition-colors duration-200 hover:text-ink"
          >
            {copy.cancel}
          </button>
        </div>
      </form>

      {/* La región existe desde el inicio: así el lector de pantalla anuncia el mensaje cuando aparece. */}
      <div role="status">
        {status === "sent" && (
          <p className="flex animate-swap items-start gap-2 font-medium text-pretty text-ink">
            <span className="flex h-[1.6em] items-center">
              <CopyIcon status="ok" />
            </span>
            {copy.sent}
          </p>
        )}
        {status === "error" && (
          <p className="mt-4 text-[14px] leading-[1.6] text-pretty text-danger-text">
            {copy.error[0]}
            <a href={`mailto:${mailto}`} className="wrap-anywhere underline underline-offset-4 transition-colors duration-200 hover:text-ink">
              {mailto}
            </a>
            {copy.error[1]}
          </p>
        )}
      </div>
      {status === "sent" && (
        <button
          ref={again}
          type="button"
          onClick={() => {
            flushSync(() => setStatus("idle"));
            formRef.current?.querySelector("input")?.focus();
          }}
          className={`${secondaryClass} mt-4`}
        >
          {copy.again}
        </button>
      )}
    </>
  );
}
