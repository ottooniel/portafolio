import type { Metadata } from "next";
import Link from "next/link";
import { primaryClass } from "@/components/Actions";
import Header from "@/components/Header";
import NotFoundPath from "@/components/NotFoundPath";
import { name, notFound } from "@/content/site";

export const metadata: Metadata = { title: notFound.tabTitle };

export default function NotFound() {
  return (
    <>
      <Header />
      <div className="relative isolate flex min-h-svh flex-col overflow-hidden bg-obs">
        {/* La retícula del hero, quieta. */}
        <div aria-hidden="true" className="hero-grid absolute inset-0 -z-10" />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-linear-to-t from-obs to-transparent"
        />

        <main
          id="contenido"
          tabIndex={-1}
          className="wrap flex flex-1 flex-col justify-end pt-32 pb-12 outline-none md:pb-16"
        >
          <p aria-hidden="true" className="display text-white/10">
            {notFound.number}
          </p>
          <h1 className="title-1 mt-6 text-ink">{notFound.title}</h1>
          <p className="body mt-6 max-w-[480px] text-soft">{notFound.text}</p>
          <NotFoundPath />
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
            <Link href={notFound.back.href} className={`${primaryClass} gap-2`}>
              <span aria-hidden="true">←</span>
              {notFound.back.label}
            </Link>
            <div className="flex gap-8">
              {notFound.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="ui inline-flex min-h-11 items-center text-ink underline decoration-white/25 decoration-1 underline-offset-[6px] transition-colors duration-200 hover:decoration-ink"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </main>

        <footer className="wrap pb-10">
          {/* El año queda fijo en el HTML al hacer el build. */}
          <p className="text-[13px] leading-[1.6] text-meta">
            © {new Date().getFullYear()} {name}
          </p>
        </footer>
      </div>
    </>
  );
}
