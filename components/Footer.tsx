import Image from "next/image";
import { ArrowUpRight, Download, Mail, MapPin, Phone } from "lucide-react";

import { LinkedInIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { profile } from "@/data/profile";
import { buildWhatsAppUrl } from "@/lib/contact-links";

const { person, contact, nav } = profile;

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <footer className="bg-navy-mesh relative overflow-hidden text-blue-100">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-0 h-64 w-64 rounded-full border border-white/[0.06]" />
        <div className="absolute -right-8 top-10 h-40 w-40 rounded-full border border-gold/15" />
      </div>

      <div className="container-page relative pb-24 pt-14 sm:pb-16 sm:pt-16">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_0.9fr_1.1fr] lg:gap-12">
          <div>
            <a
              href="#home"
              className="inline-flex items-center rounded-2xl bg-cream px-4 py-3 shadow-[0_14px_34px_-18px_rgba(0,0,0,0.7)] ring-1 ring-white/20"
              aria-label="MIT World Peace University logo — back to top"
            >
              <Image
                src={person.logo}
                alt={person.logoAlt}
                width={760}
                height={230}
                sizes="220px"
                className="h-11 w-auto sm:h-12"
              />
            </a>

            <p className="mt-5 max-w-sm font-display text-lg font-semibold leading-snug text-white">
              {person.tagline}
            </p>
            <p className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed text-blue-100/70">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" aria-hidden="true" />
              {contact.address}
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-light">
              Explore
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-sm font-medium text-blue-100/80 transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#education"
                  className="text-sm font-medium text-blue-100/80 transition-colors duration-200 hover:text-white"
                >
                  Education
                </a>
              </li>
              <li>
                <a
                  href="#philosophy"
                  className="text-sm font-medium text-blue-100/80 transition-colors duration-200 hover:text-white"
                >
                  Teaching
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-light">
              Connect
            </h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 text-sm font-medium text-blue-100/85 transition-colors duration-200 hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#4ADE80]" />
                  WhatsApp · {contact.phoneDisplay}
                  <span className="sr-only"> (opens in a new tab)</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li>
                <a
                  href={`tel:${contact.phoneRaw}`}
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-blue-100/85 transition-colors duration-200 hover:text-white"
                >
                  <Phone className="h-4 w-4 text-gold-light" aria-hidden="true" />
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-blue-100/85 transition-colors duration-200 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-gold-light" aria-hidden="true" />
                  {contact.email}
                  {contact.emailIsPlaceholder ? (
                    <span className="text-[10px] uppercase tracking-wider text-gold-light">(placeholder)</span>
                  ) : null}
                </a>
              </li>
              <li>
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-blue-100/85 transition-colors duration-200 hover:text-white"
                >
                  <LinkedInIcon className="h-4 w-4 text-gold-light" />
                  LinkedIn
                  {contact.linkedinIsPlaceholder ? (
                    <span className="text-[10px] uppercase tracking-wider text-gold-light">(placeholder)</span>
                  ) : null}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>

            <a
              href={person.profilePdf}
              download
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2.5 text-xs font-bold text-white transition-colors duration-200 hover:border-gold-light/60 hover:bg-white/10"
            >
              <Download className="h-4 w-4 text-gold-light" aria-hidden="true" />
              Download Profile (PDF)
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-blue-100/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Dr. Nitin K. Khedkar. All rights reserved.</p>
          <p>MIT World Peace University, Kothrud, Pune, Maharashtra</p>
        </div>
      </div>
    </footer>
  );
}
