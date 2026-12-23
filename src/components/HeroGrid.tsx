"use client";

import { useEffect, useRef } from "react";

// Retícula del hero. Con puntero fino se desplaza hasta 12 px en X y 8 px en Y, en sentido contrario al cursor.
// Sin JavaScript o con movimiento reducido queda quieta.
export default function HeroGrid() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = ref.current;
    const hero = grid?.closest("section");
    if (!grid || !hero) return;

    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;

    const tick = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;
      grid.style.transform = `translate(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px)`;
      const moving = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.05;
      frame = moving ? requestAnimationFrame(tick) : 0;
    };

    const moveTo = (x: number, y: number) => {
      if (!fine.matches || reduce.matches) return;
      target.x = x;
      target.y = y;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      moveTo(
        ((event.clientX - rect.left) / rect.width - 0.5) * -24,
        ((event.clientY - rect.top) / rect.height - 0.5) * -16,
      );
    };
    const onLeave = () => moveTo(0, 0);

    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="hero-grid absolute inset-0" />;
}
