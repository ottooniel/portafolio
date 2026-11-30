import { experience } from "@/content/site";
import Section from "./Section";
import SectionHeader from "./SectionHeader";
import TextLink from "./TextLink";

const row = "reveal border-t border-line py-7 md:py-10 lg:grid lg:grid-cols-[240px_1fr] lg:gap-12";
const label = "type-label mb-4 text-text-muted lg:mb-0";

export default function Experience() {
  const { title, job, education, certifications } = experience;
  return (
    <Section id="experiencia">
      <SectionHeader id="experiencia-title" className="mb-10 md:mb-16" title={title} />

      <div className={row}>
        <div className="mb-4 lg:mb-0">
          <p className="type-mono text-text">{job.dates}</p>
          <p className="type-label mt-2 text-text-muted">{job.mode}</p>
        </div>
        <div>
          <h3 className="type-title-2 text-text">
            {job.role}
          </h3>
          <p className="type-body mt-2">
            <TextLink href={job.companyUrl} external className="text-text-muted hover:text-text">
              {job.company}
            </TextLink>
          </p>
          <ul className="type-body mt-6 max-w-[720px] list-disc space-y-3 pl-[18px] marker:text-text-muted">
            {job.bullets.map((b) => (
              <li key={b} className="pl-1 md:pl-1.5">{b}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className={row}>
        <p className={label}>{education.label}</p>
        <div>
          <p className="type-title-3 text-text">{education.degree}</p>
          <p className="type-body mt-2 text-text-muted">{education.school}</p>
        </div>
      </div>

      <div className={row}>
        <p className={label}>{certifications.label}</p>
        <ul className="divide-y divide-white/7">
          {certifications.items.map((c) => (
            <li key={c.name} className="py-3 first:pt-0 last:pb-0 md:py-4 sm:flex sm:items-baseline sm:justify-between sm:gap-6">
              <span className="type-body block text-text">
                {c.url ? (
                  <TextLink href={c.url} external className="inline-block text-text">
                    {c.name}
                  </TextLink>
                ) : (
                  c.name
                )}
              </span>
              <span className="type-label mt-1 block shrink-0 text-text-muted sm:mt-0">{c.issuer}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
