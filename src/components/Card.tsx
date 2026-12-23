import type { ElementType } from "react";

export default function Card({
  as,
  children,
  className = "",
}: {
  as?: "div" | "li" | "article";
  children: React.ReactNode;
  className?: string;
}) {
  const Tag = (as ?? "div") as ElementType;
  return <Tag className={`rounded-2xl border border-white/10 bg-card ${className}`}>{children}</Tag>;
}
