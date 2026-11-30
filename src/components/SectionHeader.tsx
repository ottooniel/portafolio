// `id` debe ser el de la sección + "-title": Section lo usa en aria-labelledby.
// `className` fija el margen inferior, que cambia por sección.
export default function SectionHeader({
  id,
  title,
  className,
}: {
  id: string;
  title: string;
  className?: string;
}) {
  return (
    <header className={`reveal ${className ?? ""}`}>
      <h2 id={id} className="type-title-1 text-text">
        {title}
      </h2>
    </header>
  );
}
