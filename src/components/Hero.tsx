import Image from "next/image";
import { hero, socialLinks } from "@/content/site";
import Button from "./Button";
import HeroVideo from "./HeroVideo";
import RichText from "./RichText";
import TextLink from "./TextLink";

export default function Hero() {
  return (
    <section
      data-hero
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[760px] items-end overflow-hidden md:min-h-[810px] md:items-center"
    >
      {/* El póster se pinta de inmediato (LCP) y queda solo cuando el video no corre. */}
      <Image
        src="/hero_poster.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[78%_center] md:object-right"
      />
      <HeroVideo />
      {/* Legibilidad: degradado vertical en móvil; desvanecido inferior de 160 px en escritorio. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-bg/55 via-bg/20 via-40% to-bg md:hidden" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 hidden h-40 bg-linear-to-b from-transparent to-bg md:block"
      />

      {/* En móvil, fondo `bg` al 85 % detrás del texto para que no se lea sobre las líneas del circuito. */}
      <div className="site-container pt-[104px] pb-[72px] max-md:bg-linear-to-b max-md:from-transparent max-md:to-bg/85 max-md:to-[104px] md:pt-[136px] md:pb-[120px]">
        <h1 id="hero-title" className="type-display text-text">
          {hero.firstName}
          <br />
          {hero.lastName}
        </h1>
        <p className="type-hero-subtitle mt-4 text-text-muted md:mt-5">
          {hero.role}
        </p>
        <p className="type-body-lg mt-[22px] max-w-[520px] md:mt-7">
          <RichText parts={hero.phrase} />
        </p>
        <div className="mt-8 flex items-center gap-6 md:mt-10 md:gap-8">
          <Button href={hero.primary.href}>{hero.primary.label}</Button>
          <TextLink href={hero.secondary.href} standalone>
            {hero.secondary.label}
          </TextLink>
        </div>
        <div className="mt-10 flex items-center gap-6 md:mt-14 md:gap-7">
          {socialLinks.map((link) => (
            <TextLink key={link.href} href={link.href} external standalone className="type-ui text-text-body">
              {link.label}
            </TextLink>
          ))}
          <span aria-hidden="true" className="h-4 w-px bg-white/18" />
          <span className="type-label text-text-muted">{hero.location}</span>
        </div>
      </div>
    </section>
  );
}
