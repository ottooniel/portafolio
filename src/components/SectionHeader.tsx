// `id` debe ser el de la sección + "-title": la sección lo usa en aria-labelledby.
export default function SectionHeader({
  id,
  title,
  index,
  note,
  tone = "dark",
}: {
  id: string;
  title: string;
  index: string;
  note?: string;
  tone?: "dark" | "light";
}) {
  const hairline = tone === "light" ? "border-line" : "border-white/10";
  const meta = tone === "light" ? "text-tinta2" : "text-meta";
  const heading = tone === "light" ? "text-tinta" : "text-ink";

  return (
    <header className={`border-t pt-6 mb-10 md:mb-14 ${hairline}`}>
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
