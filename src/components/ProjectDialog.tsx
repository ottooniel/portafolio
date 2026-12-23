"use client";

import { useRef } from "react";

export default function ProjectDialog({
  titleId, openLabel, closeLabel, heading, children,
}: {
  titleId: string;
  openLabel: string;
  closeLabel: string;
  heading: React.ReactNode;
  children: React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-medium text-ink transition-colors hover:border-white/40 hover:bg-white/4"
      >
        {openLabel} <span aria-hidden="true">→</span>
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onClose={() => trigger.current?.focus({ preventScroll: true })}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="mx-auto mt-auto mb-0 max-h-[88vh] w-full max-w-[640px] overflow-y-auto overscroll-contain rounded-t-2xl bg-lift p-0 text-ink backdrop:bg-black/65 sm:my-auto sm:rounded-2xl"
      >
        <div className="body rounded-[inherit] border border-white/10 p-6 sm:p-8">
          <div className="mb-4 flex items-start justify-between gap-4">
            {heading}
            <button
              type="button"
              aria-label={closeLabel}
              onClick={() => dialog.current?.close()}
              className="grid size-11 shrink-0 place-items-center rounded-full border border-white/15 transition-colors hover:border-white/40 hover:bg-white/4"
            >
              <svg aria-hidden="true" width="16" height="16" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 3l10 10M13 3 3 13" />
              </svg>
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </>
  );
}
