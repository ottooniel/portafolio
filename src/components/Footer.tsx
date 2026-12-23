import { footer, name } from "@/content/site";

export default function Footer() {
  return (
    <footer className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[13px] leading-[1.6] text-meta">
      {/* El año queda fijo en el HTML al hacer el build. */}
      <p>
        © {new Date().getFullYear()} {name} · {footer.place}
      </p>
      <p className="mono-meta">{footer.process}</p>
    </footer>
  );
}
