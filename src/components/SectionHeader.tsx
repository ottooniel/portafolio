// `id` debe ser el de la sección + "-title": Section lo usa en aria-labelledby.
// `className` fija el margen inferior, que cambia por sección.
// Sin `index`, se conserva el encabezado v6. Con `index`, el de la v7 (`0N //` + H2).
export default function SectionHeader({
  id,
  title,
  className,
  index,
  note,
  tone = "dark",
}: {
  id: string;
  title: string;
  className?: string;
  index?: string;
  note?: string;
  tone?: "dark" | "light";
}) {
  if (!index) {
    return (
      <header className={`reveal ${className ?? ""}`}>
        <h2 id={id} className="type-title-1 text-text">
          {title}
        </h2>
      </header>
    );
  }

  const hairline = tone === "light" ? "border-line-light" : "border-white/10";
  const meta = tone === "light" ? "text-tinta2" : "text-meta";
  const heading = tone === "light" ? "text-tinta" : "text-ink";

  return (
    <header className={`border-t pt-6 mb-10 md:mb-14 ${hairline} ${className ?? ""}`}>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className={`mono mb-3 flex items-center gap-2 ${meta}`} aria-hidden="true">
            <span className="size-1.5 rounded-full bg-accent" />
            {`${index} //`}
          </p>
          <h2 id={id} className={`title-1 ${heading}`}>
            {title}
          </h2>
        </div>
        {note ? <p className={`mono max-w-[384px] text-pretty ${meta}`}>{note}</p> : null}
      </div>
    </header>
  );
}
