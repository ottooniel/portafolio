import { experience } from "@/content/site";
import ChipList from "./Chip";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const item =
  "relative grid gap-y-2 pb-12 pl-7 last:pb-0 md:grid-cols-[220px_minmax(0,1fr)] md:gap-x-10 md:pl-0";
const date = "mono text-tinta2";

// Línea y nodo de una entrada. La línea llega hasta el nodo siguiente; la última entrada no la lleva.
function Marker({ last = false }: { last?: boolean }) {
  return (
    <>
      {!last && (
        <span
          aria-hidden="true"
          className="absolute top-3 -bottom-3 left-[5px] w-px bg-line md:left-[229px]"
        />
      )}
      <span
        aria-hidden="true"
        className="absolute top-[7px] left-0 size-[11px] rounded-full border-2 border-tinta bg-bone md:left-[224px]"
      />
    </>
  );
}

function When({ children, note }: { children: React.ReactNode; note: string }) {
  return (
    <div className="md:pr-10 md:text-right">
      <p className={date}>{children}</p>
      <p className="mono-meta mt-0.5 text-tinta2">{note}</p>
    </div>
  );
}

type CertificationItem = { name: string; issuer: string; url?: string };

// Con `url`, toda la fila es el enlace y se invierte. Sin `url` no hay credencial pública: es texto.
function Certification({ name, issuer, url }: CertificationItem) {
  const { linkLabel, noLinkLabel, newTabNote } = experience.certifications;
  const text = (
    <>
      <span className="cert-issuer mono">{issuer}</span>
      <span className="cert-name">{name}</span>
    </>
  );

  if (!url) {
    return (
      <div className="cert-row">
        {text}
        <span className="cert-action mono-meta">{noLinkLabel}</span>
      </div>
    );
  }

  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="cert-row">
      {text}
      <span className="cert-action">
        <span className="cert-button">
          <span className="cert-label" data-label={linkLabel}>
            {linkLabel}
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="size-[15px] shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M4 12 12 4" />
            <path d="M6.5 4H12v5.5" />
          </svg>
          <span className="sr-only"> {newTabNote}</span>
        </span>
      </span>
    </a>
  );
}

export default function Experience() {
  const { title, job, education, certifications } = experience;
  return (
    <section id="experiencia" aria-labelledby="experiencia-title" className="scroll-mt-24">
      <div className="wrap pt-24 md:pt-32">
        <Reveal>
          <SectionHeader id="experiencia-title" index="02" tone="light" title={title} />
        </Reveal>

        <ol>
          <Reveal as="li" className={item}>
            <Marker />
            <When note={job.mode}>{job.dates}</When>
            <div className="md:pl-8">
              <h3 className="title-2 text-[24px] text-tinta">{job.company}</h3>
              <p className="ui mt-1 text-tinta">{job.role}</p>
              <p className="body mt-3 mb-4 max-w-[640px] text-tinta2">{job.text}</p>
              <ChipList label={job.chipsLabel} items={job.chips} tone="light" />
            </div>
          </Reveal>

          <Reveal as="li" className={item}>
            <Marker />
            <When note={education.label}>{education.status}</When>
            <div className="md:pl-8">
              <h3 className="title-2 text-[22px] text-tinta">{education.degree}</h3>
              <p className="body mt-1 text-tinta2">{education.school}</p>
            </div>
          </Reveal>

          <Reveal as="li" className={item}>
            <Marker last />
            <h3 id="certificaciones" className={`${date} scroll-mt-24 md:pr-10 md:text-right`}>{certifications.label}</h3>
            <div className="md:pl-8">
              <div className="cert-table">
                <div className="cert-head" aria-hidden="true">
                  <span>{certifications.columns.issuer}</span>
                  <span>{certifications.columns.name}</span>
                  <span>{certifications.columns.credential}</span>
                </div>
                <ul>
                  {certifications.items.map((certification) => (
                    <li key={certification.name} className="cert-item">
                      <Certification {...certification} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </ol>
      </div>
    </section>
  );
}
