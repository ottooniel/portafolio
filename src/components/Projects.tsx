import { projects, projectsNote, projectsTitle } from "@/content/projects";
import FlagshipCard from "./FlagshipCard";
import BentoCard from "./BentoCard";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function Projects() {
  return (
    <section
      id="proyectos"
      aria-labelledby="proyectos-title"
      className="scroll-mt-24 bg-obs pt-24 pb-28 md:pt-32 md:pb-40"
    >
      <div className="wrap">
        <Reveal>
          <SectionHeader id="proyectos-title" index="01" title={projectsTitle} note={projectsNote} />
        </Reveal>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {projects.map(({ meta, Body }, index) =>
            meta.kind === "flagship" ? (
              <Reveal key={meta.title} delay={index * 120} className="lg:col-span-5 lg:first:col-span-7">
                <FlagshipCard meta={meta}>
                  <Body />
                </FlagshipCard>
              </Reveal>
            ) : null,
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-6">
          {projects.map(({ meta, Body }) =>
            meta.kind === "flagship" ? null : (
              <Reveal
                key={meta.title}
                delay={meta.kind === "echo" ? 100 : meta.kind === "map" ? 60 : 0}
                className={
                  meta.kind === "echo"
                    ? "md:col-span-3 lg:col-span-2 lg:col-start-5 lg:row-span-2 lg:row-start-1"
                    : meta.kind === "form" ? "md:col-span-6 lg:col-span-4" : "md:col-span-3 lg:col-span-4"
                }
              >
                <BentoCard meta={meta}>
                  <Body />
                </BentoCard>
              </Reveal>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
