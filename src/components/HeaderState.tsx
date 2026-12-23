"use client";

import { useEffect } from "react";
import { navLinks } from "@/content/site";

// Marca la sección activa y el tema claro del encabezado. Sin JavaScript no hace nada:
// los enlaces del encabezado siguen funcionando.
export default function HeaderState() {
  useEffect(() => {
    const header = document.querySelector("[data-header]");
    if (!(header instanceof HTMLElement)) return;

    const setActive = (id: string | null) => {
      for (const link of header.querySelectorAll<HTMLAnchorElement>("[data-section]")) {
        const current = id !== null && link.dataset.section === id;
        if (current) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      }
    };

    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((node): node is HTMLElement => node !== null);

    const visible = new Map<string, number>();
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible.set(entry.target.id, entry.intersectionRatio);
        }
        let best: string | null = null;
        let bestRatio = 0;
        for (const link of navLinks) {
          const ratio = visible.get(link.id) ?? 0;
          if (ratio > bestRatio) {
            best = link.id;
            bestRatio = ratio;
          }
        }
        setActive(bestRatio > 0 ? best : null);
      },
      { threshold: [0, 0.15, 0.35, 0.55, 0.75] },
    );
    for (const section of sections) sectionObserver.observe(section);

    const updateTheme = () => {
      const bands = document.querySelectorAll("[data-band='light']");
      let light = false;
      for (const band of bands) {
        const rect = band.getBoundingClientRect();
        if (rect.top <= 40 && rect.bottom > 40) light = true;
      }
      header.toggleAttribute("data-light", light);
    };

    updateTheme();
    window.addEventListener("scroll", updateTheme, { passive: true });
    window.addEventListener("resize", updateTheme);
    return () => {
      sectionObserver.disconnect();
      window.removeEventListener("scroll", updateTheme);
      window.removeEventListener("resize", updateTheme);
    };
  }, []);

  return null;
}
