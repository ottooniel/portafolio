import type { FlagshipMeta } from "@/content/projects";
import BanguatTerminal from "./BanguatTerminal";
import Card from "./Card";
import ChipList from "./Chip";
import ExternalLink from "./ExternalLink";
import ProjectDetail from "./ProjectDetail";
import RadarPanel from "./RadarPanel";

export default function FlagshipCard({ meta, children }: { meta: FlagshipMeta; children: React.ReactNode }) {
  const titleId = `proyecto-${meta.title.toLowerCase().replaceAll(" ", "-")}`;
  const { panel } = meta;

  return (
    <Card className="h-full">
      <article aria-labelledby={titleId} className="flex h-full flex-col gap-6 p-5 leading-[1.6] sm:p-7">
        <div className="flex flex-col gap-2">
          <p className="mono-meta text-meta">{meta.tag}</p>
          {/* "banguat-mcp" va en mono porque es el nombre de un paquete. */}
          <h3 id={titleId} className={`text-ink ${panel.type === "terminal" ? "title-flag-mono" : "title-flag"}`}>
            {meta.title}
          </h3>
          <div className="body max-w-[560px] text-soft">{children}</div>
        </div>

        {panel.type === "radar" ? <RadarPanel {...panel} /> : <BanguatTerminal {...panel} />}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
          <ChipList label={`Tecnologías de ${meta.title}`} items={meta.stack} />
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {meta.links.map((link) => (
              <ExternalLink key={link.href} href={link.href}>
                {link.label}
              </ExternalLink>
            ))}
            <ProjectDetail meta={meta}>{children}</ProjectDetail>
          </div>
        </div>
      </article>
    </Card>
  );
}
