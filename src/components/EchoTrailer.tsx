"use client";

import { useEffect, useRef, useState } from "react";

export default function EchoTrailer({
  description,
  playLabel,
  pauseLabel,
}: {
  description: string;
  playLabel: string;
  pauseLabel: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  // Lo que pidió la persona con el botón. Sin elección (null), manda la preferencia de movimiento.
  const choice = useRef<"play" | "pause" | null>(null);
  const syncRef = useRef<() => void>(() => {});
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    const sync = () => {
      const wanted = choice.current ? choice.current === "play" : !reduced.matches;
      if (!wanted || !visible || document.hidden) {
        video.pause();
        // Quitar la fuente restaura el póster incluso a mitad de la partida.
        if (reduced.matches && !choice.current && video.hasAttribute("src")) {
          video.removeAttribute("src");
          video.load();
        }
        return;
      }

      // autoPlay puede ignorar preload. Diferimos la fuente hasta que se vea.
      if (!video.hasAttribute("src")) video.src = "/echo-trailer.mp4";
      void video.play().catch(() => {});
    };
    syncRef.current = sync;

    const onPreference = () => {
      choice.current = null;
      sync();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    reduced.addEventListener("change", onPreference);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", onPreference);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, []);

  const toggle = () => {
    choice.current = ref.current?.paused ? "play" : "pause";
    syncRef.current();
  };

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-white/8 bg-black md:aspect-auto md:min-h-[222px] md:flex-1">
      <video
        ref={ref}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/echo-poster.webp"
        aria-label={description}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEmptied={() => setPlaying(false)}
        className="absolute inset-0 h-full w-full object-contain"
      />
      {/* 32 px a la vista y 44 px de área táctil. Sin JavaScript no haría nada, así que no aparece. */}
      <button
        type="button"
        aria-label={playing ? pauseLabel : playLabel}
        onClick={toggle}
        className="absolute right-3 bottom-3 grid size-8 place-items-center rounded-full border border-white/14 bg-obs/75 text-ink backdrop-blur-sm transition-colors after:absolute after:-inset-[7px] hover:border-white/40 noscript:hidden"
      >
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="currentColor">
          {playing ? <path d="M4 3h2.5v10H4zM9.5 3H12v10H9.5z" /> : <path d="M5 3v10l8-5z" />}
        </svg>
      </button>
    </div>
  );
}
