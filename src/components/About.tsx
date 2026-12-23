import Image from "next/image";
import { about, name } from "@/content/site";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

// Sale 12 / 20 px por la derecha del retrato: cabe en el padding de `wrap`, sin desborde a 320 px.
function LocationPill() {
  const [place, zone] = about.location;
  return (
    <p className="mono absolute top-5 -right-3 inline-flex items-center gap-2.5 rounded-full bg-tinta py-2 pr-4 pl-2 whitespace-nowrap text-bone sm:-right-5">
      <span className="flex size-8 items-center justify-center rounded-full bg-white/10">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <circle cx="12" cy="12" r="9" />
          <ellipse className="origin-center animate-globe" cx="12" cy="12" rx="4.2" ry="9" />
          <ellipse
            className="origin-center animate-globe [animation-delay:-3s]"
            cx="12"
            cy="12"
            rx="4.2"
            ry="9"
          />
          <path d="M3.6 9h16.8M3.6 15h16.8" />
        </svg>
      </span>
      <span>
        {place} <span className="text-soft">·</span> {zone}
      </span>
    </p>
  );
}

export default function About() {
  const { title, photoAlt, photoCaption, lead, text, process } = about;
  return (
    <section id="sobre-mi" aria-labelledby="sobre-mi-title" className="scroll-mt-24">
      <div className="wrap pt-14 pb-28 md:pt-20 md:pb-40">
        <Reveal>
          <SectionHeader id="sobre-mi-title" index="03" tone="light" title={title} />
        </Reveal>

        <div className="grid items-start gap-12 md:grid-cols-[minmax(0,360px)_minmax(0,1fr)] md:gap-16">
          <Reveal className="relative w-full max-w-[360px]">
            <figure className="rounded-[18px] border border-line-light bg-white p-2.5">
              <Image
                src="/portrait.webp"
                alt={photoAlt}
                width={864}
                height={1152}
                className="aspect-[4/5] w-full rounded-[12px] object-cover"
              />
              <figcaption className="mono-meta flex justify-between gap-4 px-1.5 pt-2.5 text-tinta2">
                <span>{name}</span>
                <span>{photoCaption}</span>
              </figcaption>
            </figure>
            <LocationPill />
          </Reveal>

          <div className="flex flex-col gap-10">
            <Reveal>
              <p className="lead max-w-[680px] text-tinta">{lead}</p>
              <p className="body mt-5 max-w-[640px] text-[17px] text-tinta2">{text}</p>
            </Reveal>

            {/* Cada enlace mide 44 px de alto; en móvil las partes bajan de línea enteras. */}
            <Reveal className="mono flex max-w-[680px] flex-wrap items-center gap-x-2 border-t border-line-light pt-2 text-tinta2">
              <p className="text-tinta">
                {process.label} <span aria-hidden="true">·</span>
              </p>
              <ul className="contents">
                {process.links.map((link, i) => (
                  <li key={link.href} className="flex items-center gap-2">
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center underline underline-offset-[6px] transition-colors duration-200 hover:text-accent"
                    >
                      {/* Un solo hijo flex, para que el texto oculto no parta la línea. */}
                      <span>
                        {link.label}
                        <span className="sr-only"> (se abre en otra pestaña)</span>
                      </span>
                    </a>
                    {i < process.links.length - 1 && <span aria-hidden="true">·</span>}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
