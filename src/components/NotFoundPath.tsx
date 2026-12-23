"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// Línea "GET {ruta} → 404". La ruta solo existe en el navegador: en el HTML estático no se pinta nada.
export default function NotFoundPath() {
  const path = useSyncExternalStore(
    subscribe,
    () => window.location.pathname,
    () => "",
  );
  if (!path) return null;

  return (
    <p className="mono mt-6 w-fit max-w-full rounded-[6px] border border-white/10 px-3.5 py-2.5 wrap-anywhere text-soft">
      GET <span className="text-ink">{path}</span> → 404
    </p>
  );
}
