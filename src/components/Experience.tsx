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
          className="absolute top-3 -bottom-3 left-[5px] w-px bg-line-light md:left-[229px]"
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

function Certification({ name, issuer, url }: { name: string; issuer: string; url?: string }) {
  return (
    <div className="flex h-full flex-col rounded-[12px] border border-line-light bg-white p-5">
      <p className="mono-meta text-tinta2">{issuer}</p>
      <p className="body mt-2 mb-2 leading-snug font-semibold text-balance text-tinta">{name}</p>
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="ui group mt-auto -mb-2 inline-flex min-h-11 items-center gap-1.5 self-start text-[14px] text-tinta transition-colors duration-200 hover:text-accent"
        >
          {experience.certifications.linkLabel}
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M4 12 12 4" />
            <path d="M6.5 4H12v5.5" />
          </svg>
          <span className="sr-only"> de {name} (se abre en otra pestaña)</span>
        </a>
      )}
    </div>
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

          {/* Aquí el reveal va en cada tarjeta, escalonado, y no en la entrada. */}
          <li className={item}>
            <Marker last />
            <h3 className={`${date} md:pr-10 md:text-right`}>{certifications.label}</h3>
            <ul className="grid max-w-[812px] gap-5 sm:grid-cols-2 md:pl-8">
              {certifications.items.map((certification, i) => (
                <Reveal key={certification.name} as="li" delay={(i % 2) * 80}>
                  <Certification {...certification} />
                </Reveal>
              ))}
            </ul>
          </li>
        </ol>
      </div>
    </section>
  );
}
