import Magnetic from "./Magnetic";

const primaryClass =
  "inline-flex min-h-[52px] items-center justify-center rounded-full bg-bone px-6 font-sans text-[15px] font-semibold leading-[1.6] text-obs forced-colors:border transition-[color,background-color,border-color] duration-200 hover:bg-white";

const contactClass =
  "inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/20 px-6 font-sans text-[15px] font-medium leading-[1.6] text-ink transition-[color,background-color,border-color] duration-200 hover:border-white/45 hover:bg-white/4";

const secondaryClass =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-white/15 px-4 font-sans text-[14px] font-medium leading-[1.6] text-ink transition-[color,background-color,border-color] duration-200 hover:border-white/40 hover:bg-white/4";

export function PrimaryButton({
  href,
  children,
  magnet = 12,
}: {
  href: string;
  children: React.ReactNode;
  magnet?: number;
}) {
  return (
    <Magnetic distance={magnet}>
      <a href={href} className={primaryClass}>
        {children}
      </a>
    </Magnetic>
  );
}

export function ContactButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Magnetic distance={8}>
      <a href={href} className={contactClass}>
        {children}
      </a>
    </Magnetic>
  );
}

export function SecondaryButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} className={secondaryClass}>
      {children}
    </a>
  );
}

export { primaryClass, contactClass, secondaryClass };
