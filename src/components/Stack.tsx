import { Fragment } from "react";
import { stack } from "@/content/site";
import Section from "./Section";
import SectionHeader from "./SectionHeader";

export default function Stack() {
  return (
    <Section id="stack" alt>
      <SectionHeader id="stack-title" className="mb-10 md:mb-16" title={stack.title} />
      <dl className="border-b border-line">
        {stack.rows.map((row) => (
          <div
            key={row.label}
            className="reveal border-t border-line py-5 md:py-7 lg:grid lg:grid-cols-[240px_1fr] lg:items-baseline lg:gap-12"
          >
            <dt className="type-label text-text-muted">
              {row.label}
            </dt>
            <dd className="type-title-3 mt-2 text-text lg:mt-0">
              {row.items.map((item, i) => (
                <Fragment key={item}>
                  {i > 0 && <span className="text-text-muted"> · </span>}
                  {item}
                </Fragment>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
