import type { BentoMeta } from "@/content/projects";
import Card from "./Card";
import ChipList from "./Chip";
import EchoTrailer from "./EchoTrailer";
import ExternalLink from "./ExternalLink";
import ProjectDetail from "./ProjectDetail";

function ProjectFlow({ steps }: { steps: string[] }) {
  return (
    <div className="@container rounded-xl border border-white/10 bg-obs p-3">
      <ol className="mono-meta grid items-stretch gap-6 text-center text-ink @lg:min-h-[106px] @lg:grid-cols-3 @lg:items-center @lg:gap-8">
        {steps.map((step, index) => (
          <li
            key={step}
            className="relative grid place-items-center rounded-md border border-white/10 bg-tinta px-2 py-2 text-balance @lg:min-h-16"
          >
            {step}
            {index < steps.length - 1 && (
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
                className="absolute -bottom-5 left-1/2 size-4 -translate-x-1/2 rotate-90 text-soft @lg:top-1/2 @lg:-right-6 @lg:left-auto @lg:translate-x-0 @lg:-translate-y-1/2 @lg:rotate-0"
              >
                <path d="M1 8h14m-5-5 5 5-5 5" />
              </svg>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function BentoCard({ meta, children }: { meta: BentoMeta; children: React.ReactNode }) {
  const links = meta.kind === "echo" && (
    <div className="flex flex-wrap gap-x-5">
      {meta.links.map(({ href, label }) => <ExternalLink key={href} href={href}>{label}</ExternalLink>)}
    </div>
  );

  return (
    <Card as="article" className="flex h-full flex-col gap-5 p-5 leading-[1.6] sm:p-6">
      <div className="flex flex-col gap-2">
        <p className="mono-meta text-meta">{meta.tag}</p>
        <h3 className="title-2 text-ink">{meta.title}</h3>
        <div className="text-[15px] text-pretty text-soft">{children}</div>
      </div>
      {meta.kind === "echo" ? (
        <EchoTrailer description={meta.description} playLabel={meta.playLabel} pauseLabel={meta.pauseLabel} />
      ) : (
        <ProjectFlow steps={meta.flow} />
      )}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
        {meta.kind === "echo" ? links : <ChipList label={`Tecnologías de ${meta.title}`} items={meta.stack} />}
        <ProjectDetail meta={meta}>{children}</ProjectDetail>
      </div>
    </Card>
  );
}
