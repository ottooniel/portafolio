import Link from "next/link";
import { brand, navLinks, skipLink } from "@/content/site";
import CommandPalette from "./CommandPalette";
import HeaderState from "./HeaderState";

export default function Header() {
  return (
    <>
      <a
        href={skipLink.href}
        className="fixed top-4 left-4 z-[60] -translate-y-[200%] rounded-2xl bg-lift px-5 py-3 ui text-ink focus:translate-y-0"
      >
        {skipLink.label}
      </a>
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50">
        <div className="wrap">
          <div data-header className="site-header pointer-events-auto flex items-center justify-between gap-3 rounded-2xl border px-3 py-1.5 backdrop-blur-[24px] lg:px-4">
            <Link href="/" aria-label={brand.ariaLabel} className="mark inline-flex min-h-11 min-w-11 items-center">
              {brand.mark.slice(0, -1)}
              <span className="text-accent">{brand.mark.slice(-1)}</span>
            </Link>
            <nav aria-label="Principal" className="ml-auto hidden lg:block">
              <ul className="flex items-center gap-1">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      data-section={link.id}
                      className="nav-link mono inline-flex min-h-11 items-center gap-2 px-3"
                    >
                      <span className="nav-dot size-1.5 rounded-full" aria-hidden="true" />
                      <span><span className="nav-index">{`${link.index} //`}</span>{` ${link.label}`}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <CommandPalette />
          </div>
        </div>
      </header>
      <HeaderState />
    </>
  );
}
