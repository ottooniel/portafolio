import { hero, socialLinks } from "@/content/site";
import { ContactButton, PrimaryButton } from "./Actions";
import HeroGrid from "./HeroGrid";
import SocialIcon from "./SocialIcon";
import StackMarquee from "./StackMarquee";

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
                className="inline-flex size-11 items-center justify-center rounded-full text-soft transition-colors duration-200 hover:bg-white/6 hover:text-ink"
              >
                {/* El de LinkedIn es un cuadrado lleno: a 20 px se ve más grande que el de GitHub. */}
                <SocialIcon label={link.label} className={link.label === "LinkedIn" ? "size-[18px]" : "size-5"} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <StackMarquee />
    </section>
  );
}
