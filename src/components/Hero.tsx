import { hero, socialLinks } from "@/content/site";
import { ContactButton, PrimaryButton } from "./Actions";
import HeroGrid from "./HeroGrid";
import StackMarquee from "./StackMarquee";

const socialIcons: Record<string, string> = {
  GitHub:
    "M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.84 1.18 3.1 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z",
  LinkedIn:
    "M1.77 0h20.45C23.2 0 24 .77 24 1.73v20.54c0 .96-.8 1.73-1.78 1.73H1.77C.79 24 0 23.23 0 22.27V1.73C0 .77.79 0 1.77 0zM3.56 9v11.45h3.56V9H3.56zm5.79 0v11.45h3.55v-5.67c0-1.49.29-2.94 2.14-2.94 1.83 0 1.85 1.71 1.85 3.04v5.57h3.56v-6.28c0-3.09-.67-5.46-4.27-5.46-1.73 0-2.89.95-3.37 1.85h-.05V9H9.35zM5.34 3.3a2.065 2.065 0 1 0 0 4.13 2.065 2.065 0 0 0 0-4.13z",
};

export default function Hero() {
  const [place, timeZone] = hero.location.split(" · ");

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-obs"
    >
      <HeroGrid />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-obs to-transparent"
      />

      <div className="wrap relative flex flex-1 flex-col justify-end pt-32 pb-12 md:pb-16">
        <p className="hero-fade mono mb-6 text-soft [animation-delay:.05s]">
          <span
            aria-hidden="true"
            className="mr-2 inline-block size-1.5 -translate-y-0.5 rounded-full bg-accent"
          />
          {place} <span className="text-meta">·</span> {timeZone}
        </p>
        {/* El espacio entre las dos líneas separa las palabras para los lectores de pantalla. */}
        <h1 id="hero-title" className="display text-ink">
          <span className="hero-line">
            <span className="[animation-delay:.12s]">{hero.firstName}</span>
          </span>{" "}
          <span className="hero-line">
            <span className="[animation-delay:.26s]">{hero.lastName}</span>
          </span>
        </h1>
        <p className="hero-fade hero-sub mt-6 max-w-[620px] text-soft [animation-delay:.5s]">
          <span className="text-ink">{hero.role}</span>
          {hero.phrase}
        </p>
        <div className="hero-fade mt-9 flex flex-wrap items-center gap-3 [animation-delay:.65s]">
          <PrimaryButton href={hero.primary.href}>
            <span>
              {hero.primary.label}
              <span aria-hidden="true" className="ml-2">
                →
              </span>
            </span>
          </PrimaryButton>
          <ContactButton href={hero.secondary.href}>{hero.secondary.label}</ContactButton>
          <div className="ml-1 flex items-center gap-1">
            {socialLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.label} (se abre en otra pestaña)`}
                className="inline-flex size-11 items-center justify-center rounded-full text-soft transition-[color,background-color] duration-200 hover:bg-white/6 hover:text-ink"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  fillRule="evenodd"
                  // El de LinkedIn es un cuadrado lleno: a 20 px se ve más grande que el de GitHub.
                  className={link.label === "LinkedIn" ? "size-[18px]" : "size-5"}
                >
                  <path d={socialIcons[link.label]} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      <StackMarquee />
    </section>
  );
}
