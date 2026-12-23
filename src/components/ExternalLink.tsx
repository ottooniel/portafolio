// Enlace externo v7: subrayado blanco 25 % a 6 px, flecha ↗ de 16 px que se mueve 2 px, alto mínimo 44 px.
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
      className="group inline-flex min-h-11 items-center gap-1.5 font-sans text-[15px] font-medium leading-[1.6] text-ink underline decoration-white/25 decoration-1 underline-offset-[6px] transition-colors duration-200 hover:decoration-ink"
    >
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M4 12 12 4" />
        <path d="M6.5 4H12v5.5" />
      </svg>
      <span className="sr-only"> (se abre en otra pestaña)</span>
    </a>
  );
}
