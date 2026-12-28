import { useCallback } from "react";

// Marca con data-fade-start y data-fade-end los lados donde queda contenido por desplazar.
// El desvanecido está en globals.css (.scroll-fade-x y .scroll-fade-y). Sin JavaScript no hay marca y todo se ve.
export function useScrollFade(axis: "x" | "y") {
  return useCallback(
    (node: HTMLElement | null) => {
      if (!node) return;

      const update = () => {
        const position = axis === "x" ? node.scrollLeft : node.scrollTop;
        const hidden = axis === "x" ? node.scrollWidth - node.clientWidth : node.scrollHeight - node.clientHeight;
        node.toggleAttribute("data-fade-start", position > 1);
        node.toggleAttribute("data-fade-end", hidden - position > 1);
      };

      // El tamaño cambia al abrir la paleta o girar el teléfono; los hijos, al filtrar.
      const resize = new ResizeObserver(update);
      const children = new MutationObserver(update);
      resize.observe(node);
      children.observe(node, { childList: true, subtree: true });
      node.addEventListener("scroll", update, { passive: true });
      return () => {
        resize.disconnect();
        children.disconnect();
        node.removeEventListener("scroll", update);
      };
    },
    [axis],
  );
}
