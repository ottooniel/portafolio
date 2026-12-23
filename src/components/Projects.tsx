import { projects, projectsNote, projectsTitle } from "@/content/projects";
import FlagshipCard from "./FlagshipCard";
import ProjectRow from "./ProjectRow";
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

        {/* Formato v6 hasta la fase 7.7, que lo cambia por el bento. */}
        <div className="mt-12 md:mt-[72px]">
          {projects.map(({ meta, Body }) =>
            meta.kind === "flagship" ? null : (
              <ProjectRow key={meta.title} meta={meta}>
                <Body />
              </ProjectRow>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
