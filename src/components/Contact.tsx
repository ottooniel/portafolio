import { contact, social, socialLinks } from "@/content/site";
import ContactForm from "./ContactForm";
import Section from "./Section";
import SectionHeader from "./SectionHeader";
import TextLink from "./TextLink";

export default function Contact() {
  return (
    <Section id="contacto" className="md:pb-24">
      <div className="flex flex-col gap-12 md:gap-16 lg:flex-row lg:gap-24">
        <div className="min-w-0 lg:flex-[1_1_440px]">
          <SectionHeader
            id="contacto-title"
            className="mb-[18px] md:mb-6"
            title={contact.title}
          />
          <p className="type-body-lg leading-[1.6] md:leading-[1.65]">{contact.text}</p>
          <p className="mt-7 md:mt-10">
            <a
              href={`mailto:${social.email}`}
              className="tap-target type-title-3 inline-block border-b border-text/35 pb-[5px] text-text transition-colors duration-200 hover:border-accent motion-reduce:transition-none md:pb-1.5"
            >
              {social.email}
            </a>
          </p>
          <ul className="mt-6 flex gap-6 md:mt-8 md:gap-7">
            {socialLinks.map((link) => (
              <li key={link.href}>
                <TextLink href={link.href} external standalone>
                  {link.label}
                </TextLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 lg:flex-[1_1_480px] lg:pt-2">
          <ContactForm copy={contact.form} mailto={social.email} />
        </div>
      </div>
    </Section>
  );
}
