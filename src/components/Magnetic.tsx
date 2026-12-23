"use client";

import { useEffect, useRef } from "react";

// Sigue al cursor hasta `distance` px en X y al 60 % en Y. Solo con puntero fino y sin movimiento reducido.
// La transición también suaviza la entrada: sin ella el botón saltaría de golpe hasta el cursor.
export default function Magnetic({
  distance,
  children,
}: {
  distance: number;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");

    const reset = () => {
      node.style.transform = "";
    };

    const onMove = (event: PointerEvent) => {
      if (!fine.matches || reduce.matches) return;
      // Centro en reposo: a la posición actual se le resta lo que ya está desplazado, aun a media transición.
      const rect = node.getBoundingClientRect();
      const shift = new DOMMatrix(getComputedStyle(node).transform);
      const nx = (event.clientX - (rect.left - shift.m41 + rect.width / 2)) / (rect.width / 2);
      const ny = (event.clientY - (rect.top - shift.m42 + rect.height / 2)) / (rect.height / 2);
      const x = Math.max(-1, Math.min(1, nx)) * distance;
      const y = Math.max(-1, Math.min(1, ny)) * distance * 0.6;
      node.style.transform = `translate(${x}px, ${y}px)`;
    };

    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", reset);
    return () => {
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", reset);
    };
  }, [distance]);

  return (
    <div ref={ref} className="inline-flex transition-transform duration-350 ease-[cubic-bezier(.2,.75,.15,1)]">
      {children}
    </div>
  );
}
