"use client";

import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { navLinks, palette, social } from "@/content/site";
import { useScrollFade } from "./useScrollFade";

type Command = {
  id: string;
  group: string;
  label: string;
  hint: string;
  href?: string;
  external?: boolean;
  action?: "copy-email";
  // Solo aparece al buscar: no ocupa lugar en la lista inicial.
  searchOnly?: boolean;
};

const commands: Command[] = [
  ...navLinks.map((link) => ({
    id: link.id,
    group: palette.groups.go,
    label: palette.sections[link.id as keyof typeof palette.sections],
    hint: palette.hints[link.id as keyof typeof palette.hints],
    href: link.href,
  })),
  {
    id: "certificaciones",
    group: palette.groups.go,
    label: palette.certifications,
    hint: palette.hints.experiencia,
    href: "/#certificaciones",
    searchOnly: true,
  },
  {
    id: "copy-email",
    group: palette.groups.actions,
    label: palette.copyEmail,
    hint: palette.hints.copyEmail,
    action: "copy-email",
  },
  {
    id: "github",
    group: palette.groups.links,
    label: palette.github,
    hint: palette.hints.github,
    href: social.github,
    external: true,
  },
  {
    id: "linkedin",
    group: palette.groups.links,
    label: palette.linkedin,
    hint: palette.hints.linkedin,
    href: social.linkedin,
    external: true,
  },
  {
    id: "radar",
    group: palette.groups.links,
    label: palette.radar,
    hint: palette.hints.radar,
    href: social.radar,
    external: true,
  },
];

function fold(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase();
}

function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="7" cy="7" r="4.5" />
      <path d="M10.5 10.5 14 14" />
    </svg>
  );
}

function subscribe() {
  return () => {};
}

function CommandIcon({ command }: { command: Command }) {
  if (command.action === "copy-email") {
    return (
      <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="5" y="5" width="8" height="8" rx="1.5" />
        <path d="M3 11V3.5A1.5 1.5 0 0 1 4.5 2H11" />
      </svg>
    );
  }
  if (command.external) {
    return (
      <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 3H3.5A1.5 1.5 0 0 0 2 4.5v8A1.5 1.5 0 0 0 3.5 14h8A1.5 1.5 0 0 0 13 12.5V10" />
        <path d="M9 2h5v5" />
        <path d="M14 2 7.5 8.5" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 8h10" />
      <path d="M9 4l4 4-4 4" />
    </svg>
  );
}

export default function CommandPalette() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const fromKeyboard = useRef(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const listId = useId();
  const labelId = useId();
  const inputId = useId();
  const listFade = useScrollFade("y");
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);

  const filtered = useMemo(() => {
    const needle = fold(query.trim());
    if (!needle) return commands.filter((command) => !command.searchOnly);
    return commands.filter((command) => fold(`${command.label} ${command.hint} ${command.group}`).includes(needle));
  }, [query]);

  const openPalette = () => {
    // Con un detalle de proyecto abierto, ⌘K lo cierra: si no, "Ir a" movería la página detrás del modal.
    document.querySelectorAll<HTMLDialogElement>("dialog[open]").forEach((other) => other.close());
    setQuery("");
    setActive(0);
    dialog.current?.showModal();
    setOpen(true);
    queueMicrotask(() => input.current?.focus());
  };

  const closePalette = () => {
    dialog.current?.close();
  };

  const run = async (command: Command) => {
    if (command.action === "copy-email") {
      try {
        await navigator.clipboard.writeText(social.email);
        setToast(palette.copied);
      } catch {
        setToast(palette.copyFailed);
      }
      closePalette();
      return;
    }
    if (!command.href) return;
    closePalette();
    if (command.external) {
      window.open(command.href, "_blank", "noopener,noreferrer");
      return;
    }
    window.location.assign(command.href);
  };

  const moveActive = (next: number) => {
    fromKeyboard.current = true;
    setActive(next);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      if (dialog.current?.open) closePalette();
      else openPalette();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!fromKeyboard.current) return;
    fromKeyboard.current = false;
    const command = filtered[active];
    if (!command) return;
    document.getElementById(`${listId}-${command.id}`)?.scrollIntoView({ block: "nearest" });
  }, [active, filtered, listId]);

  // La lista vuelve arriba al abrir y al buscar: la opción elegida es la primera.
  useEffect(() => {
    document.getElementById(listId)?.scrollTo(0, 0);
  }, [open, query, listId]);

  const groups = useMemo(() => {
    const order = [palette.groups.go, palette.groups.actions, palette.groups.links];
    return order
      .map((group) => ({ group, items: filtered.filter((command) => command.group === group) }))
      .filter((entry) => entry.items.length > 0);
  }, [filtered]);

  const activeCommand = filtered[active];
  const listboxId = filtered.length > 0 ? listId : undefined;

  return (
    <>
      <button
        type="button"
        aria-label={palette.openLabel}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={(event) => {
          // WebKit no enfoca los botones al hacer clic, y el foco vuelve a donde estaba al abrir.
          event.currentTarget.focus({ preventScroll: true });
          openPalette();
        }}
        className="palette-btn inline-flex min-h-11 items-center gap-2 rounded-full border px-3 mono"
      >
        <SearchIcon />
        <span className="lg:hidden">{palette.menu}</span>
        <kbd className="rounded border border-current/20 px-1.5 py-0.5 font-mono text-[12px] leading-[1.6]">{palette.shortcut}</kbd>
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={labelId}
        // El foco lo devuelve el navegador al cerrar. Enfocar aquí llega tarde: deshace el salto de "Ir a".
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === dialog.current) closePalette();
        }}
        className="mx-auto mt-[12vh] mb-auto w-[min(560px,calc(100%-32px))] max-w-[560px] rounded-2xl border border-white/10 bg-lift p-0 text-ink backdrop:bg-black/60"
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-3 py-3 sm:px-4">
          <label id={labelId} htmlFor={inputId} className="sr-only">
            {palette.placeholder}
          </label>
          <input
            ref={input}
            id={inputId}
            role="combobox"
            aria-expanded={filtered.length > 0}
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-activedescendant={activeCommand ? `${listId}-${activeCommand.id}` : undefined}
            value={query}
            placeholder={palette.placeholder}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                moveActive(filtered.length === 0 ? 0 : (active + 1) % filtered.length);
              } else if (event.key === "ArrowUp") {
                event.preventDefault();
                moveActive(filtered.length === 0 ? 0 : (active - 1 + filtered.length) % filtered.length);
              } else if (event.key === "Home") {
                event.preventDefault();
                moveActive(0);
              } else if (event.key === "End") {
                event.preventDefault();
                moveActive(Math.max(filtered.length - 1, 0));
              } else if (event.key === "Enter") {
                event.preventDefault();
                if (activeCommand) void run(activeCommand);
              }
            }}
            className="min-w-0 flex-1 rounded-lg bg-transparent text-[16px] text-ink placeholder:text-soft"
          />
          <button
            type="button"
            aria-label={palette.closeLabel}
            onClick={closePalette}
            className="palette-close mono-meta inline-flex size-11 shrink-0 items-center justify-center rounded-full border"
          >
            {palette.close}
          </button>
        </div>

        <div>
          {filtered.length === 0 ? (
            <div className="px-4 py-6">
              <p className="body text-soft">{palette.empty.replace("{búsqueda}", query)}</p>
              <button
                type="button"
                className="mt-4 inline-flex min-h-11 items-center text-ink underline decoration-white/25 underline-offset-[6px]"
                onClick={() => {
                  setQuery("");
                  setActive(0);
                  input.current?.focus();
                }}
              >
                {palette.showAll}
              </button>
            </div>
          ) : (
            <div ref={listFade} id={listId} role="listbox" className="scroll-fade-y max-h-[52vh] scroll-py-8 overflow-y-auto py-2 pointer-coarse:max-h-[58vh]">
              {groups.map(({ group, items }) => (
                <div key={group} role="group" aria-label={group}>
                  <p className="mono-meta px-4 py-2 text-soft">{group}</p>
                  {items.map((command) => {
                    const index = filtered.indexOf(command);
                    const selected = index === active;
                    return (
                      <div
                        key={command.id}
                        id={`${listId}-${command.id}`}
                        role="option"
                        aria-selected={selected}
                        className={`mx-2 flex h-[46px] cursor-pointer items-center gap-3 rounded-xl border px-3 ${selected ? "border-white/15 bg-white/6" : "border-transparent"}`}
                        onPointerMove={(event) => {
                          if (event.movementX === 0 && event.movementY === 0) return;
                          setActive(index);
                        }}
                        onClick={() => void run(command)}
                      >
                        <CommandIcon command={command} />
                        <span className="ui shrink-0">{command.label}</span>
                        <span className="mono-meta ml-auto min-w-0 truncate text-soft">{command.hint}</span>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-4 border-t pointer-coarse:hidden border-white/10 px-4 py-3 mono-meta text-[11px] text-soft">
          <span>{palette.help.move}</span>
          <span>{palette.help.open}</span>
          <span>{palette.help.close}</span>
        </div>
      </dialog>

      {mounted
        ? createPortal(
            <div
              role="status"
              aria-live="polite"
              className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/14 bg-lift px-4 py-2 ui text-ink ${toast ? "" : "sr-only"}`}
            >
              {toast}
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
