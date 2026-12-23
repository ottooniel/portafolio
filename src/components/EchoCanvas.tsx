"use client";

import { useEffect, useRef } from "react";

const step = 1000 / 60;

export default function EchoCanvas({ rate, description }: { rate: string; description: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const style = getComputedStyle(canvas);
    const ink = style.color;
    const accent = style.getPropertyValue("--accent");
    let visible = false;
    let frame = 0;
    let tick = 0;
    let last = 0;

    function draw(context: CanvasRenderingContext2D) {
      const { clientWidth: w, clientHeight: h } = context.canvas;
      context.clearRect(0, 0, w, h);
      context.strokeStyle = ink;
      context.globalAlpha = 0.06;
      context.beginPath();
      for (let x = 0; x < w; x += 24) {
        context.moveTo(x, 0);
        context.lineTo(x, h);
      }
      for (let y = 0; y < h; y += 24) {
        context.moveTo(0, y);
        context.lineTo(w, y);
      }
      context.stroke();

      // La misma curva para el punto y los ecos, separados por 36 pasos.
      const point = (age: number) => {
        const t = (tick - age) / 60;
        return [w * (0.5 + 0.36 * Math.sin(t)), h * (0.5 + 0.33 * Math.sin(2 * t + 0.6))] as const;
      };
      for (let age = 144; age > 0; age--) {
        context.globalAlpha = (1 - age / 144) * 0.45;
        context.beginPath();
        context.moveTo(...point(age));
        context.lineTo(...point(age - 1));
        context.stroke();
      }
      for (let echo = 3; echo >= 0; echo--) {
        const [x, y] = point(echo * 36);
        context.globalAlpha = 1 - echo * 0.2;
        context.beginPath();
        context.arc(x, y, 5, 0, Math.PI * 2);
        context.fillStyle = ink;
        if (echo === 0) context.fill();
        else context.stroke();
        if (echo === 1) {
          context.fillStyle = accent;
          context.beginPath();
          context.arc(x, y, 3, 0, Math.PI * 2);
          context.fill();
        }
      }
    }

    const animate = (now: number) => {
      const steps = Math.floor((now - last) / step);
      if (steps > 0) {
        tick += steps;
        last += steps * step;
        draw(ctx);
      }
      frame = requestAnimationFrame(animate);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      if (!visible || document.hidden || motion.matches) return;
      last = performance.now();
      frame = requestAnimationFrame(animate);
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      ctx.scale(ratio, ratio);
      draw(ctx);
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    resize.observe(canvas);
    observer.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div className="relative min-h-[222px] flex-1 overflow-hidden rounded-xl border border-white/10 bg-obs">
      <canvas ref={ref} role="img" aria-label={description} className="absolute inset-0 size-full text-ink" />
      <span className="mono-meta absolute top-3 left-3 rounded-md border border-white/10 bg-obs px-2 py-1 text-soft">
        {rate}
      </span>
    </div>
  );
}
