"use client";

import { useEffect, useRef } from "react";

export default function EchoTrailer({ description }: { description: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    const sync = () => {
      if (reduced.matches || !visible || document.hidden) {
        video.pause();
        // Quitar la fuente restaura el póster incluso a mitad de la partida.
        if (reduced.matches && video.hasAttribute("src")) {
          video.removeAttribute("src");
          video.load();
        }
        return;
      }

      // autoPlay puede ignorar preload. Diferimos la fuente hasta que se vea.
      if (!video.hasAttribute("src")) video.src = "/echo-trailer.mp4";
      void video.play().catch(() => {});
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, []);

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
        className="absolute inset-0 h-full w-full object-contain"
      />
    </div>
  );
}
