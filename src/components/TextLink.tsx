// Enlace de texto con subrayado fino que pasa a `accent` en hover. `external` abre en otra pestaña y agrega ↗.
// `className` reemplaza la tipografía por defecto (tamaño, peso y color).
// `standalone` es un enlace que no va dentro de un párrafo: su caja mide 44 px de alto y el margen
// negativo la compensa, sin mover nada. Los demás amplían el área de toque con `tap-target`.
export default function TextLink({
  href,
  external = false,
  standalone = false,
  className = "type-ui text-text",
  children,
}: {
  href: string;
  external?: boolean;
  standalone?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`${className} ${standalone ? "-my-[11px] inline-block py-[11px]" : "tap-target"} underline decoration-text/35 decoration-1 underline-offset-4 transition-colors duration-200 hover:decoration-accent motion-reduce:transition-none`}
    >
      {children}
      {external && (
        <>
          {/* Espacio duro: el ↗ no queda solo en otra línea. */}
          <span aria-hidden="true">&nbsp;↗</span>
          <span className="sr-only"> (abre en una pestaña nueva)</span>
        </>
      )}
    </a>
  );
}
