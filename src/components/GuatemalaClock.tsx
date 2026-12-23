"use client";

import { useSyncExternalStore } from "react";
import { contact } from "@/content/site";

const format = new Intl.DateTimeFormat("es-GT", {
  timeZone: "America/Guatemala",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

const subscribe = (onTick: () => void) => {
  const timer = window.setInterval(onTick, 1000);
  return () => window.clearInterval(timer);
};

// La hora solo existe en el cliente: el HTML exportado la deja vacía, con el ancho reservado.
export default function GuatemalaClock() {
  const time = useSyncExternalStore(
    subscribe,
    () => format.format(new Date()),
    () => "",
  );

  return (
    <p className="mono text-[14px] text-meta noscript:hidden">
      {contact.clock.label} <time className="inline-block min-w-[8ch] text-ink">{time}</time> {contact.clock.zone}
    </p>
  );
}
