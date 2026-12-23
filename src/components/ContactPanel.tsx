"use client";

import { useRef, useState } from "react";
import { contact, palette, social } from "@/content/site";
import ContactForm from "./ContactForm";
import { CopyIcon, useCopy } from "./copy";
import Magnetic from "./Magnetic";

const panelId = "contact-form";

// Copiar el correo y abrir el formulario. El formulario queda montado al cerrarlo, para no perder lo escrito.
export default function ContactPanel() {
  const [status, copy] = useCopy(social.email);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <>
      <div className="mt-10 flex flex-wrap items-center gap-3 *:max-w-full">
        <Magnetic distance={10}>
          <button
            type="button"
            onClick={copy}
            className="inline-flex min-h-14 min-w-0 items-center gap-2 rounded-full bg-bone pr-2 pl-4 font-mono text-[12px] text-obs transition-colors duration-200 hover:bg-white min-[375px]:text-[13px] sm:gap-3 sm:pr-3 sm:pl-5 sm:text-[15px] forced-colors:border"
          >
            <span className="truncate">{social.email}</span>
            <span className="inline-flex h-9 w-[84px] flex-none items-center justify-center gap-1.5 rounded-full bg-obs/8 font-sans text-[13px] font-semibold sm:w-[110px] noscript:hidden">
              {status !== "failed" && <CopyIcon status={status} />}
              {contact.copy[status]}
            </span>
          </button>
        </Magnetic>
        <span role="status" className="sr-only">
          {status === "ok" ? palette.copied : status === "failed" ? palette.copyFailed : ""}
        </span>
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(!open)}
          className="inline-flex min-h-14 items-center gap-2 rounded-full border border-white/20 px-5 ui text-ink transition-colors duration-200 hover:border-white/45 hover:bg-white/4 noscript:hidden"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-[18px] shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3.5 6.5 12 13l8.5-6.5" />
          </svg>
          {open ? contact.toggle.close : contact.toggle.open}
        </button>
      </div>

      <div
        id={panelId}
        hidden={!open}
        className="mt-6 animate-swap rounded-2xl border border-white/10 bg-obs p-5 sm:p-6"
      >
        <ContactForm
          copy={contact.form}
          mailto={social.email}
          // Si se cerró mientras enviaba, se abre otra vez: el resultado no puede quedar oculto.
          onFinish={() => setOpen(true)}
          onCancel={() => {
            setOpen(false);
            // "Cancelar" desaparece con el panel: el foco vuelve al botón que lo abrió.
            toggle.current?.focus();
          }}
        />
      </div>
    </>
  );
}
