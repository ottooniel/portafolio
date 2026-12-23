// `className` ajusta el padding cuando una sección no usa el estándar.
export default function Section({
  id,
  alt = false,
  className = "",
  children,
}: {
  id: string;
  alt?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`section-line scroll-mt-24 py-[72px] md:py-28 ${alt ? "bg-bg-alt" : "bg-bg"} ${className}`}
    >
      <div className="site-container">{children}</div>
    </section>
  );
}
