import { detail, type BentoMeta } from "@/content/projects";
import Card from "./Card";
import ChipList from "./Chip";
import EchoCanvas from "./EchoCanvas";
import ExternalLink from "./ExternalLink";
import ProjectDialog from "./ProjectDialog";

function FormDiagram() {
  return (
    <div aria-hidden="true" className="flex items-center gap-3 rounded-xl border border-white/10 bg-obs p-4">
      <div className="mono-meta flex-1 text-soft">
        {detail.table}
        {[0, 1, 2].map((row) => (
          <div key={row} className="flex h-7 items-center justify-between border-t border-white/10">
            <span className="h-1.5 w-1/3 rounded-full bg-white/15" />
            <span className="h-1.5 w-1/4 rounded-full bg-white/25" />
          </div>
        ))}
      </div>
      <svg width="24" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-soft">
        <path d="M1 8h22m-6-6 6 6-6 6" />
      </svg>
      <div className="flex flex-1 flex-col gap-2">
        {["w-4/5", "w-3/5", "w-7/10"].map((width) => (
          <div key={width} className="flex h-7 items-center rounded-md border border-white/10 bg-white/2 px-2">
            <span className={`h-1.5 rounded-full bg-white/20 ${width}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

function RouteMap() {
  return (
    <div aria-hidden="true" className="relative h-[132px] overflow-hidden rounded-xl border border-white/10 bg-obs">
      <svg className="size-full" viewBox="0 0 320 132" preserveAspectRatio="none" fill="none">
        <path d="M40 0v132M100 0v132M160 0v132M220 0v132M280 0v132M0 32h320M0 84h320M0 120 320 0" className="stroke-white/10" />
        <path d="M40 84 100 56H160L220 32H280" className="stroke-route" strokeDasharray="5 5" strokeWidth="2" strokeLinecap="round" />
      </svg>
      {["left-[12.5%] top-[64%]", "left-1/2 top-[42%]", "left-[87.5%] top-[24%]"].map((position, i) => (
        <span key={position} className={`absolute size-3 -translate-1/2 rounded-full ring-2 ring-obs ${position} ${i === 2 ? "bg-accent" : "bg-ink"}`} />
      ))}
      <span className="mono-meta absolute right-3 bottom-3 rounded-md border border-white/10 bg-obs px-2 py-1 text-soft">
        {detail.map}
      </span>
    </div>
  );
}

export default function BentoCard({ meta, children }: { meta: BentoMeta; children: React.ReactNode }) {
  const titleId = `detail-${meta.kind}`;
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
        <EchoCanvas rate={meta.rate} description={meta.description} />
      ) : meta.kind === "form" ? <FormDiagram /> : <RouteMap />}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
        {meta.kind === "echo" ? links : <ChipList label={`Tecnologías de ${meta.title}`} items={meta.stack} />}
        <ProjectDialog
          titleId={titleId}
          openLabel={detail.open}
          closeLabel={detail.close}
          heading={
            <div>
              <p className="mono-meta mb-2 text-soft">{meta.tag}</p>
              <h2 id={titleId} className="title-modal">{meta.title}</h2>
            </div>
          }
        >
          <div className="text-soft">{meta.summary ?? children}</div>
          <h3 className="mono-meta mt-6 mb-2 text-soft">{detail.architecture}</h3>
          <dl className="divide-y divide-white/10 border-y border-white/10">
            {meta.architecture.map(([label, value]) => (
              <div key={label} className="grid gap-1 py-3 sm:grid-cols-[112px_1fr] sm:gap-6">
                <dt className="mono-meta text-soft">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 mb-5 rounded-xl border border-white/10 bg-obs p-4">
            <h3 className="mono-meta mb-1 flex items-center gap-2 text-soft">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              {detail.decision}
            </h3>
            <p>{meta.decision}</p>
          </div>
          {links || <p className="mono-meta text-soft">{detail.privateNote}</p>}
        </ProjectDialog>
      </div>
    </Card>
  );
}
