import Image from "next/image";
import { diagramNote, type HowItsMade as HowItsMadeData, type ProjectMeta } from "@/content/projects";
import EchoTrailer from "./EchoTrailer";
import Fact from "./Fact";
import FlowDiagram from "./FlowDiagram";
import TextLink from "./TextLink";

function Media({ media }: { media: ProjectMeta["media"] }) {
  if (media.type === "diagram") {
    return (
      <div className="rounded-[6px] border border-line bg-white/2 px-4 py-7 md:px-8 md:py-10">
        <FlowDiagram nodes={media.nodes} data={media.data} emphasizeCenter={media.emphasizeCenter} />
        <p className="type-small mt-5 text-text-muted md:mt-6">{diagramNote}</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[6px] border border-line">
      {media.type === "trailer" ? (
        <div className="aspect-[4/5] bg-black md:aspect-[16/10]">
          <EchoTrailer />
        </div>
      ) : (
        <Image
          src={media.src}
          alt=""
          width={media.width}
          height={media.height}
          loading="lazy"
          sizes="(min-width: 1024px) 620px, 100vw"
          className="aspect-[16/10] w-full object-cover object-right"
        />
      )}
    </div>
  );
}

// Prueba de cómo se construyó el sitio: cada punto enlaza a su evidencia.
function HowItsMade({ title, items }: HowItsMadeData) {
  return (
    <div className="mt-2.5 md:mt-3">
      <h4 className="type-label text-text-muted">{title}</h4>
      <dl className="mt-3">
        {items.map((item) => (
          <div key={item.title} className="border-t border-line py-[14px] sm:grid sm:grid-cols-[200px_1fr] sm:gap-5 md:py-4">
            <dt className="type-body font-medium text-text">{item.title}</dt>
            <dd className="type-body mt-1.5 sm:mt-0">
              <p>{item.text}</p>
              <p className="mt-1.5">
                <TextLink href={item.link.href} external standalone>
                  {item.link.label}
                </TextLink>
              </p>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function ProjectRow({ meta, children }: { meta: ProjectMeta; children: React.ReactNode }) {
  const titleId = `proyecto-${meta.title.toLowerCase().replaceAll(" ", "-")}`;
  const stack = meta.stack.join(" · ");

  return (
    <article
      aria-labelledby={titleId}
      className="reveal grid gap-6 border-t border-line py-12 md:gap-8 md:py-[72px] lg:grid-cols-[55fr_45fr] lg:items-start lg:gap-12 xl:gap-[72px]"
    >
      {/* Desde 1024 px el medio acompaña la lectura de las filas largas: 96 px = barra (80) y 16 de aire. */}
      <div className="lg:sticky lg:top-24">
        <Media media={meta.media} />
      </div>

      {/* Todos los bloques de la columna de texto van separados 20 px (18 en móvil). */}
      <div className="flex flex-col gap-[18px] md:gap-5">
        <div className="flex flex-col gap-3">
          <p className="type-label text-accent">
            {meta.tag}
            {meta.note && <span className="mt-1.5 block text-text-muted">{meta.note}</span>}
          </p>
          <h3 id={titleId} className="type-title-2 text-text">
            {meta.title}
          </h3>
        </div>

        {meta.kind === "public" ? (
          <>
            <div className="type-body-lg">{children}</div>
            <dl className="flex flex-col gap-[18px] border-t border-line pt-[18px] md:gap-5 md:pt-5">
              <div>
                <dt className="type-label text-text-muted">Arquitectura</dt>
                <dd className="type-body mt-1.5">{meta.architecture.join(" · ")}</dd>
              </div>
              <div>
                <dt className="type-label text-text-muted">Stack</dt>
                <dd className="type-body mt-1.5 text-text">{stack}</dd>
              </div>
            </dl>
            <div className="flex flex-wrap gap-6 md:mt-1 md:gap-7">
              {meta.links.map((link) => (
                <TextLink key={link.href} href={link.href} external standalone>
                  {link.label}
                </TextLink>
              ))}
            </div>
            {meta.howItsMade && <HowItsMade {...meta.howItsMade} />}
          </>
        ) : (
          <dl className="grid gap-5 border-t border-line pt-[18px] sm:grid-cols-2 sm:gap-x-7 sm:gap-y-6 md:pt-5">
            {children}
            <Fact label="Stack" wide>
              {stack}
            </Fact>
          </dl>
        )}
      </div>
    </article>
  );
}
