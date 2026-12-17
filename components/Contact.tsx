import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import { LinkedInIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/data/profile";
import { buildWhatsAppUrl } from "@/lib/contact-links";

const { contact } = profile;

export function Contact() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-line bg-card-soft py-20 sm:py-24 lg:py-28"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="Get in Touch"
          title={
            <span id="contact-heading">
              Let&apos;s start a <span className="text-brand">conversation</span>
            </span>
          }
          description="For academic collaborations, research partnerships, speaking invitations or student guidance, reach out directly or send a message."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <Reveal>
              <article className="card-surface p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#25D366]/15 text-[#128C4A] ring-1 ring-[#25D366]/25 dark:text-[#4ADE80]">
                    <WhatsAppIcon className="h-6 w-6" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-text">
                      WhatsApp
                    </p>
                    <p className="mt-1 font-display text-lg font-bold tracking-[-0.01em] text-foreground">
                      {contact.phoneDisplay}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      Opens a chat with a message already written. You can edit it before you send.
                    </p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-brand transition-colors hover:text-accent-text"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Chat on WhatsApp
                      <span className="sr-only"> (opens in a new tab)</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <article className="card-surface flex h-full flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-royal/[0.08] text-brand dark:bg-white/[0.07]">
                      <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    {contact.emailIsPlaceholder ? (
                      <span className="rounded-full border border-gold/40 bg-gold/10 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.12em] text-accent-text">
                        Placeholder
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-accent-text">
                    Email
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1 break-words font-display text-[15px] font-bold text-foreground transition-colors hover:text-brand"
                  >
                    {contact.email}
                  </a>
                  {contact.emailIsPlaceholder ? (
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      Placeholder address — update it in <code className="font-mono text-[11px]">data/profile.ts</code>.
                    </p>
                  ) : null}
                </article>

                <article className="card-surface flex h-full flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-royal/[0.08] text-brand dark:bg-white/[0.07]">
                      <LinkedInIcon className="h-[18px] w-[18px]" />
                    </span>
                    {contact.linkedinIsPlaceholder ? (
                      <span className="rounded-full border border-gold/40 bg-gold/10 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.12em] text-accent-text">
                        Placeholder
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-accent-text">
                    LinkedIn
                  </p>
                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 break-words font-display text-[15px] font-bold text-foreground transition-colors hover:text-brand"
                  >
                    {contact.linkedinUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                    <span className="sr-only">
                      {contact.linkedinIsPlaceholder
                        ? " (placeholder, opens in a new tab)"
                        : " (opens in a new tab)"}
                    </span>
                  </a>
                  {contact.linkedinIsPlaceholder ? (
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      Placeholder link — replace it in <code className="font-mono text-[11px]">data/profile.ts</code>.
                    </p>
                  ) : null}
                </article>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <article className="card-surface flex items-start gap-4 p-5 sm:p-6">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gold/15 text-accent-text">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-text">
                    Address
                  </p>
                  <p className="mt-1 font-display text-base font-bold leading-snug text-foreground">
                    {contact.address}
                  </p>
                  <a
                    href={`tel:${contact.phoneRaw}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-accent-text"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {contact.phoneDisplay}
                  </a>
                </div>
              </article>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
