"use client";

import { useEffect, useId, useState } from "react";
import type { TerminalData } from "@/content/projects";

// Terminal de banguat-mcp. Las opciones son radios nativos: las flechas las da el navegador.
export default function BanguatTerminal({ command, copy, toolsLabel, tools, note }: TerminalData) {
  const [active, setActive] = useState(0);
  // Un objeto nuevo por clic: copiar otra vez reinicia el tiempo del aviso.
  const [copied, setCopied] = useState<{ status: "idle" | "ok" | "failed" }>({ status: "idle" });
  const { status } = copied;
  const id = useId();
  const tool = tools[active];

  useEffect(() => {
    if (copied.status === "idle") return;
    const timer = window.setTimeout(() => setCopied({ status: "idle" }), copied.status === "ok" ? 1800 : 2600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied({ status: "ok" });
    } catch {
      setCopied({ status: "failed" });
    }
  };

  return (
    <div className="rounded-xl border border-white/10 bg-obs font-mono">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 py-2 pr-2 pl-4">
        <code className="text-[14px] whitespace-nowrap text-ink">
          <span aria-hidden="true" className="text-meta">
            ${" "}
          </span>
          {command}
        </code>
        <button
          type="button"
          aria-label={status === "idle" ? copy.label : undefined}
          onClick={onCopy}
          className={`inline-flex min-h-11 w-[116px] items-center justify-center gap-1.5 rounded-full border text-[13px] transition-colors duration-200 ${status === "ok" ? "border-bone bg-bone text-obs" : "border-white/15 text-ink hover:border-white/40 hover:bg-white/4"}`}
        >
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5">
            {status === "ok" ? (
              <path d="m3 8.5 3.5 3.5L13 4.5" />
            ) : (
              <>
                <rect x="5" y="5" width="8" height="8" rx="1.5" />
                <path d="M3 11V3.5A1.5 1.5 0 0 1 4.5 2H11" />
              </>
            )}
          </svg>
          {copy[status]}
        </button>
        <span role="status" className="sr-only">
          {status === "ok" ? copy.okStatus : status === "failed" ? copy.failedStatus : ""}
        </span>
      </div>

      <div role="radiogroup" aria-label={toolsLabel} className="flex flex-wrap gap-1.5 px-3 pt-3">
        {tools.map(({ name }, index) => (
          <label
            key={name}
            className="relative inline-flex min-h-11 cursor-pointer items-center rounded-[6px] border border-white/10 px-2.5 text-[12px] text-soft transition-colors hover:text-ink has-checked:border-white/40 has-checked:bg-white/6 has-checked:text-ink has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent"
          >
            <input
              type="radio"
              name={`${id}-tool`}
              checked={index === active}
              onChange={() => setActive(index)}
              className="absolute inset-0 cursor-pointer appearance-none outline-none"
            />
            {name}
          </label>
        ))}
      </div>

      <div aria-live="polite" className="px-4 pt-4 pb-5">
        <p id={`${id}-call`} className="text-[13px] text-pretty wrap-anywhere text-ink">
          <span aria-hidden="true" className="text-accent">
            ›{" "}
          </span>
          {tool.call}
        </p>
        {/* Enfocable para poder desplazar el JSON con el teclado. */}
        <pre
          key={tool.name}
          role="group"
          aria-labelledby={`${id}-call`}
          tabIndex={0}
          className="mt-3 animate-swap scheme-dark overflow-x-auto [animation-duration:350ms] text-[13px] leading-[1.6] text-code"
        >
          <code>{tool.response}</code>
        </pre>
      </div>

      <p className="mono-meta border-t border-white/10 px-4 py-2.5 text-[11px] text-meta">{note}</p>
    </div>
  );
}
