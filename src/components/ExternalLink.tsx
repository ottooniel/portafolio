// Enlace externo v7: subrayado blanco 25 % a 6 px, flecha ↗ que se mueve 2 px, alto mínimo 44 px.
export default function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex min-h-11 items-center gap-1 font-sans text-[15px] font-medium leading-[1.6] text-ink underline decoration-white/25 decoration-1 underline-offset-[6px] transition-colors duration-200 hover:decoration-ink"
    >
      {children}
      <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        ↗
      </span>
      <span className="sr-only"> (se abre en otra pestaña)</span>
    </a>
  );
}
