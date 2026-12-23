"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { RadarPanelData } from "@/content/projects";

// Panel de Radar: pestañas con ← → Inicio y Fin. Las cifras son fijas y llevan su fecha al pie.
export default function RadarPanel({ domain, badge, tabsLabel, summaryLabel, tabs, source }: RadarPanelData) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const current = tabs[active];

  // La fila se desplaza en pantallas angostas: la pestaña elegida siempre queda completa a la vista.
  const select = (index: number) => {
    setActive(index);
    buttons.current[index]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const next = {
      ArrowRight: (active + 1) % tabs.length,
      ArrowLeft: (active - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    buttons.current[next]?.focus({ preventScroll: true });
  };

  return (
    <div className="rounded-xl border border-white/10 bg-obs">
      <div className="mono-meta flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-white/15" />
        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-white/15" />
        <span className="ml-2 min-w-0 truncate text-meta">{domain}</span>
        <span className="ml-auto inline-flex items-center gap-1.5 text-[11px] text-soft">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
          {badge}
        </span>
      </div>

      <div
        role="tablist"
        aria-label={tabsLabel}
        onKeyDown={onKeyDown}
        className="flex scroll-px-2 overflow-x-auto border-b border-white/10 px-2 [scrollbar-width:none]"
      >
        {tabs.map((tab, index) => {
          const selected = index === active;
          return (
            <button
              key={tab.label}
              ref={(node) => {
                buttons.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${index}`}
              aria-selected={selected}
              aria-controls={`${id}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(index)}
              // El contorno va hacia adentro: la fila se desplaza y recortaría uno exterior.
              className={`relative min-h-11 flex-none px-3 text-[13px] font-medium transition-colors -outline-offset-3 ${selected ? "text-ink" : "text-meta hover:text-soft"}`}
            >
              {tab.label}
              {selected ? <span aria-hidden="true" className="absolute inset-x-3 bottom-0 h-0.5 bg-accent" /> : null}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${active}`}
        tabIndex={0}
        className="rounded-xl p-5 sm:p-6"
      >
        <p key={active} className="figure animate-swap text-ink">{current.value}</p>
        <p className="mt-2 text-[15px] text-ink">{current.name}</p>
        <p className="mt-1 text-[14px] text-soft">{current.note}</p>
        <ul
          aria-label={summaryLabel}
          className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-white/10 sm:grid-cols-4"
        >
          {tabs.map((tab, index) => (
            <li key={tab.label} className={`p-3 ${index === active ? "bg-card" : "bg-obs"}`}>
              <p className="font-mono text-[15px] text-ink tabular-nums">{tab.value}</p>
              <p className="mt-0.5 text-[12px] leading-tight text-meta">{tab.name}</p>
            </li>
          ))}
        </ul>
        <p className="mono-meta mt-4 text-[11px] text-meta">{source}</p>
      </div>
    </div>
  );
}
