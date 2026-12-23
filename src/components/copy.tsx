"use client";

import { useEffect, useState } from "react";

export type CopyStatus = "idle" | "ok" | "failed";

// Copia al portapapeles y vuelve al reposo solo: 1.8 s si se copió, 2.6 s si falló.
export function useCopy(text: string): [CopyStatus, () => Promise<void>] {
  // Un objeto nuevo por clic: copiar otra vez reinicia el tiempo del aviso.
  const [copied, setCopied] = useState<{ status: CopyStatus }>({ status: "idle" });

  useEffect(() => {
    if (copied.status === "idle") return;
    const timer = window.setTimeout(() => setCopied({ status: "idle" }), copied.status === "ok" ? 1800 : 2600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied({ status: "ok" });
    } catch {
      setCopied({ status: "failed" });
    }
  };

  return [copied.status, copy];
}

export function CopyIcon({ status }: { status: CopyStatus }) {
  return (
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
  );
}
