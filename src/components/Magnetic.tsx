"use client";

import { useEffect, useRef } from "react";

const EASE = "cubic-bezier(.2,.75,.15,1)";

// Sigue al cursor hasta `distance` px en X y al 60 % en Y. Solo con puntero fino y sin movimiento reducido.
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
    const rest = { left: 0, top: 0, width: 0, height: 0 };
    const offset = { x: 0, y: 0 };

    const measureRest = () => {
      const rect = node.getBoundingClientRect();
      rest.left = rect.left - offset.x;
      rest.top = rect.top - offset.y;
      rest.width = rect.width;
      rest.height = rect.height;
    };

    const reset = () => {
      offset.x = 0;
      offset.y = 0;
      node.style.transition = `transform 350ms ${EASE}`;
      node.style.transform = "translate(0, 0)";
    };

    const onMove = (event: PointerEvent) => {
      if (!fine.matches || reduce.matches) return;
      if (rest.width === 0 || rest.height === 0) measureRest();
      const nx = Math.max(-1, Math.min(1, (event.clientX - (rest.left + rest.width / 2)) / (rest.width / 2)));
      const ny = Math.max(-1, Math.min(1, (event.clientY - (rest.top + rest.height / 2)) / (rest.height / 2)));
      offset.x = nx * distance;
      offset.y = ny * distance * 0.6;
      node.style.transition = "none";
      node.style.transform = `translate(${offset.x}px, ${offset.y}px)`;
    };

    node.addEventListener("pointerenter", measureRest);
    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", reset);
    return () => {
      node.removeEventListener("pointerenter", measureRest);
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", reset);
    };
  }, [distance]);

  return (
    <div ref={ref} className="inline-flex">
      {children}
    </div>
  );
}
