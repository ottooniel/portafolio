"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { navLinks, palette, social } from "@/content/site";

type Command = {
  id: string;
  group: string;
  label: string;
  href?: string;
  external?: boolean;
  action?: "copy-email";
};

const commands: Command[] = [
  ...navLinks.map((link) => ({
    id: link.id,
    group: palette.groups.go,
    label: palette.sections[link.id as keyof typeof palette.sections],
    href: link.href,
  })),
  { id: "copy-email", group: palette.groups.actions, label: palette.copyEmail, action: "copy-email" },
  { id: "github", group: palette.groups.links, label: palette.github, href: social.github, external: true },
  { id: "linkedin", group: palette.groups.links, label: palette.linkedin, href: social.linkedin, external: true },
  { id: "radar", group: palette.groups.links, label: palette.radar, href: social.radar, external: true },
];

function fold(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase();
}

function SearchIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="7" cy="7" r="4.5" />
      <path d="M10.5 10.5 14 14" />
    </svg>
  );
}

function CommandIcon({ command }: { command: Command }) {
  if (command.action === "copy-email") {
    return (
      <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="5" y="5" width="8" height="8" rx="1.5" />
        <path d="M3 11V3.5A1.5 1.5 0 0 1 4.5 2H11" />
      </svg>
    );
  }
  if (command.external) {
    return (
      <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 3H3.5A1.5 1.5 0 0 0 2 4.5v8A1.5 1.5 0 0 0 3.5 14h8A1.5 1.5 0 0 0 13 12.5V10" />
        <path d="M9 2h5v5" />
        <path d="M14 2 7.5 8.5" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 8h10" />
      <path d="M9 4l4 4-4 4" />
    </svg>
  );
}

export default function CommandPalette() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const listId = useId();
  const inputId = useId();

  const filtered = useMemo(() => {
    const needle = fold(query.trim());
    if (!needle) return commands;
    return commands.filter((command) => fold(command.label).includes(needle) || fold(command.group).includes(needle));
  }, [query]);

  const openPalette = () => {
    lastFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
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

  const groups = useMemo(() => {
    const order = [palette.groups.go, palette.groups.actions, palette.groups.links];
    return order
      .map((group) => ({ group, items: filtered.filter((command) => command.group === group) }))
      .filter((entry) => entry.items.length > 0);
  }, [filtered]);

  const activeCommand = filtered[active];

  return (
    <>
      <button
        type="button"
        aria-label={palette.openLabel}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={openPalette}
        className="palette-btn inline-flex min-h-11 items-center gap-2 rounded-full border px-3 mono"
      >
        <SearchIcon />
        <span className="lg:hidden">{palette.menu}</span>
        <span>{palette.shortcut}</span>
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={inputId}
        onClose={() => {
          setOpen(false);
          lastFocus.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === dialog.current) closePalette();
        }}
        className="mx-auto mt-[12vh] mb-auto w-[min(560px,calc(100%-32px))] max-w-[560px] rounded-2xl border border-white/10 bg-lift p-0 text-ink backdrop:bg-black/60"
      >
        <div className="border-b border-white/10 px-4 py-3">
          <label id={inputId} className="sr-only">
            {palette.placeholder}
          </label>
          <input
            ref={input}
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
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
                setActive((index) => (filtered.length === 0 ? 0 : (index + 1) % filtered.length));
              } else if (event.key === "ArrowUp") {
                event.preventDefault();
                setActive((index) => (filtered.length === 0 ? 0 : (index - 1 + filtered.length) % filtered.length));
              } else if (event.key === "Home") {
                event.preventDefault();
                setActive(0);
              } else if (event.key === "End") {
                event.preventDefault();
                setActive(Math.max(filtered.length - 1, 0));
              } else if (event.key === "Enter") {
                event.preventDefault();
                if (activeCommand) void run(activeCommand);
              }
            }}
            className="w-full bg-transparent text-[16px] text-ink placeholder:text-soft"
          />
        </div>

        <div className="max-h-[52vh] overflow-y-auto py-2">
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
            <div id={listId} role="listbox">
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
                        className={`mx-2 flex h-[46px] cursor-pointer items-center gap-3 rounded-xl px-3 ${selected ? "bg-white/6" : ""}`}
                        onMouseEnter={() => setActive(index)}
                        onClick={() => void run(command)}
                      >
                        <CommandIcon command={command} />
                        <span className="ui flex-1">{command.label}</span>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-4 border-t border-white/10 px-4 py-3 mono-meta text-soft">
          <span>{palette.help.move}</span>
          <span>{palette.help.open}</span>
          <span>{palette.help.close}</span>
        </div>
      </dialog>

      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-lift px-4 py-2 ui text-ink ${toast ? "" : "sr-only"}`}
      >
        {toast}
      </div>
    </>
  );
}
