import { stack } from "@/content/site";

// Cuatro listas iguales que avanzan la mitad del total (dos copias con el contenido duplicado).
// Cada una mide al menos media pantalla, así nunca queda un hueco. Solo la primera se lee en voz alta.
// La franja recibe foco para poder detenerla con el teclado (WCAG 2.2.2).
export default function StackMarquee() {
  return (
    <div
      role="group"
      aria-label={stack.title}
      tabIndex={0}
      className="marquee relative border-t border-white/10 py-4 focus-visible:-outline-offset-3"
    >
      <div className="marquee-fade overflow-hidden">
        <div className="marquee-track">
          {[0, 1, 2, 3].map((copy) => (
            <ul key={copy} aria-hidden={copy > 0 || undefined} className="marquee-list">
              {stack.items.map((item) => (
                <li key={item} className="mono flex grow items-center text-[14px] whitespace-nowrap text-soft">
                  <span className="grow px-6 text-center">{item}</span>
                  <span aria-hidden="true" className="marquee-separator text-meta">
                    /
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
