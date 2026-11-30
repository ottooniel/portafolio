// Fila de la lista de definiciones de un caso de estudio (se usa desde el MDX).
// `wide` ocupa las dos columnas; `highlight` es "Decisión clave": texto `text` 500.
export default function Fact({
  label,
  wide = false,
  highlight = false,
  children,
}: {
  label: string;
  wide?: boolean;
  highlight?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <dt className="type-label text-text-muted">{label}</dt>
      <dd className={`type-body mt-1.5 ${highlight ? "font-medium text-text" : ""}`}>
        {children}
      </dd>
    </div>
  );
}
