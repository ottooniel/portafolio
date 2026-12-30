import { detail, type ProjectMeta } from "@/content/projects";
import ExternalLink from "./ExternalLink";
import ProjectDialog from "./ProjectDialog";

function DetailText({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <h3 className="mono-meta mt-6 mb-1 text-soft">{title}</h3>
      <p>{children}</p>
    </>
  );
}

function DetailList({ title, items }: { title: string; items: [string, string][] }) {
  return (
    <>
      <h3 className="mono-meta mt-6 mb-2 text-soft">{title}</h3>
      <dl className="divide-y divide-white/10 border-y border-white/10">
        {items.map(([label, value]) => (
          <div key={label} className="grid gap-1 py-3 sm:grid-cols-[112px_1fr] sm:gap-6">
            <dt className="mono-meta text-soft">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

// Detalle de un proyecto en el modal. `children` es el resumen de la tarjeta, que también abre el detalle.
export default function ProjectDetail({ meta, children }: { meta: ProjectMeta; children: React.ReactNode }) {
  const titleId = `detail-${meta.title.toLowerCase().replaceAll(" ", "-")}`;
  const links = "links" in meta ? [...meta.links, ...(meta.proof ?? [])] : [];

  return (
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
      {meta.role && <DetailText title={detail.role}>{meta.role}</DetailText>}
      {meta.problem && <DetailText title={detail.problem}>{meta.problem}</DetailText>}
      {meta.features && <DetailList title={detail.features} items={meta.features} />}
      <DetailList title={detail.architecture} items={meta.architecture} />
      <div className="mt-6 rounded-xl border border-white/10 bg-obs p-4">
        <h3 className="mono-meta mb-1 flex items-center gap-2 text-soft">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
          {detail.decision}
        </h3>
        <p>{meta.decision}</p>
        {meta.discarded && (
          <>
            <h3 className="mono-meta mt-4 mb-1 text-soft">{detail.discarded}</h3>
            <p>{meta.discarded}</p>
          </>
        )}
      </div>
      {meta.result && <DetailText title={detail.result}>{meta.result}</DetailText>}
      <div className="mt-5">
        {links.length > 0 ? (
          <div className="flex flex-wrap gap-x-5">
            {links.map(({ href, label }) => <ExternalLink key={href} href={href}>{label}</ExternalLink>)}
          </div>
        ) : (
          <p className="mono-meta text-soft">{detail.privateNote}</p>
        )}
      </div>
    </ProjectDialog>
  );
}
