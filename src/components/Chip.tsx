// Chips en una lista. No son botones.
export default function ChipList({
  label,
  items,
  tone = "dark",
}: {
  label: string;
  items: string[];
  tone?: "dark" | "light";
}) {
  const chip =
    tone === "light"
      ? "border-line-light bg-white text-tinta2"
      : "border-white/10 bg-white/2 text-soft";

  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className={`mono-meta rounded-[6px] border px-2.5 py-1 ${chip}`}>
          {item}
        </li>
      ))}
    </ul>
  );
}
