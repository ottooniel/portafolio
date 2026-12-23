import { contact, socialLinks } from "@/content/site";
import Card from "./Card";
import ContactPanel from "./ContactPanel";
import Footer from "./Footer";
import GuatemalaClock from "./GuatemalaClock";
import Reveal from "./Reveal";
import SocialIcon from "./SocialIcon";

export default function Contact() {
  return (
    <section id="contacto" aria-labelledby="contacto-title" className="scroll-mt-24 bg-obs">
      <div className="wrap pt-24 pb-10 md:pt-32">
        <Reveal>
          <Card className="p-6 sm:p-10 md:p-14">
            <p className="mono mb-3 flex items-center gap-2 text-meta" aria-hidden="true">
              <span className="size-1.5 rounded-full bg-accent" />
              04 //
            </p>
            <h2 id="contacto-title" className="title-contact max-w-[900px] text-ink">
              {contact.title}
            </h2>

            <ContactPanel />

            <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-white/10 pt-6">
              <ul className="flex flex-wrap gap-x-7">
                {socialLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mono inline-flex min-h-11 items-center gap-2.5 text-[14px] text-soft transition-colors duration-200 hover:text-ink"
                    >
                      <SocialIcon
                        label={link.label}
                        className={`shrink-0 ${link.label === "LinkedIn" ? "size-[17px]" : "size-[18px]"}`}
                      />
                      {/* Un solo hijo flex, para que el texto oculto no parta la línea. */}
                      <span className="wrap-anywhere">
                        {link.text}
                        <span className="sr-only"> (se abre en otra pestaña)</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <GuatemalaClock />
            </div>
          </Card>
        </Reveal>
        <Footer />
      </div>
    </section>
  );
}
