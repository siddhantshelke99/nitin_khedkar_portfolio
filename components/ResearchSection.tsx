import { CheckCircle2, FileCheck2, Lightbulb, Quote, Sparkles } from "lucide-react";

import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/data/profile";

const { research } = profile;

export function ResearchSection() {
  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="bg-dots absolute left-0 top-24 h-56 w-44 opacity-60 [mask-image:linear-gradient(to_right,black,transparent)]" />
      </div>

      <div className="container-page">
        <SectionHeading
          eyebrow="Research & Innovation"
          title={
            <span id="research-heading">
              Research that moves from the lab to{" "}
              <span className="text-brand">real-world impact</span>
            </span>
          }
          description="Supported by DRDO and SIU funding, with a strong record of publications, patents and mentoring in advanced manufacturing and applied AI."
        />

        <Reveal className="mt-12">
          <article className="card-surface p-6 sm:p-7">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex shrink-0 items-center gap-3.5">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-royal text-gold-light shadow-[0_12px_26px_-14px_rgba(11,61,145,0.8)]">
                  <Icon name="brain" className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold tracking-[-0.015em] text-foreground">
                    Research interests
                  </h3>
                  <p className="text-xs font-medium text-muted">
                    {research.interests.length} focus areas across manufacturing, automation and AI
                  </p>
                </div>
              </div>

              <ul className="flex flex-wrap gap-2 xl:justify-end" aria-label="Research interests">
                {research.interests.map((interest) => (
                  <li
                    key={interest}
                    className="chip transition-colors duration-200 hover:border-royal/35 hover:bg-royal/[0.05]"
                  >
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>

        <div className="mt-5 grid gap-5 lg:mt-6 lg:grid-cols-12 lg:gap-6">
          <Reveal className="lg:col-span-7">
            <article className="bg-royal-mesh relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 p-6 text-white shadow-soft sm:p-8 lg:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-64 rounded-full border border-white/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -right-8 h-40 w-40 rounded-full border border-gold/25"
              />

              <div className="relative flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-gold px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-navy">
                  <Icon name="brain" className="h-3.5 w-3.5" />
                  {research.drdoProject.supporter}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-100/70">
                  Applied AI / ML
                </span>
              </div>

              <p className="relative mt-6 font-display text-[2.6rem] font-extrabold leading-none tracking-[-0.035em] text-white sm:text-[3.25rem]">
                {research.drdoProject.amount}
              </p>
              <h3 className="relative mt-3 font-display text-xl font-bold leading-snug tracking-[-0.02em] text-white sm:text-2xl">
                {research.drdoProject.title}
              </h3>
              <p className="relative mt-3 max-w-xl text-[15px] leading-relaxed text-blue-100/85">
                {research.drdoProject.description}
              </p>

              <ul className="relative mt-6 space-y-3 border-t border-white/15 pt-6">
                {research.drdoProject.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[14.5px] leading-relaxed text-blue-50">
                    <CheckCircle2
                      className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gold-light"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <div className="flex flex-col gap-5 lg:col-span-5 lg:gap-6">
            <Reveal delay={0.08}>
              <article className="card-surface p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-accent-text">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gold/15 text-accent-text">
                      <Icon name="scroll" className="h-4 w-4" />
                    </span>
                    Publications
                  </span>
                  <span className="rounded-full border border-line bg-card-soft px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-muted">
                    SCI · Scopus · Elsevier
                  </span>
                </div>

                <div className="mt-5 flex items-end gap-3">
                  <span className="font-display text-[3.25rem] font-extrabold leading-[0.85] tracking-[-0.04em] text-foreground">
                    {research.publications.count}
                  </span>
                  <span className="pb-1 font-display text-lg font-bold text-brand">
                    {research.publications.title}
                  </span>
                </div>

                <p className="mt-4 text-[14.5px] leading-relaxed text-muted">
                  {research.publications.description}
                </p>

                <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-3 py-1.5 text-xs font-bold text-accent-text">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {research.publications.highlight}
                </p>
              </article>
            </Reveal>

            <Reveal delay={0.14} className="flex-1">
              <article className="card-surface flex h-full flex-col p-6 sm:p-7">
                <span className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-accent-text">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-royal/[0.08] text-brand dark:bg-white/[0.07]">
                    <Icon name="flask" className="h-4 w-4" />
                  </span>
                  SIU-funded research
                </span>

                <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-display text-[2.2rem] font-extrabold leading-none tracking-[-0.035em] text-brand">
                    {research.siuProjects.amount}
                  </span>
                  <span className="font-display text-base font-bold text-foreground">
                    {research.siuProjects.title}
                  </span>
                </div>

                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
                  {research.siuProjects.description}
                </p>
              </article>
            </Reveal>
          </div>

          <Reveal delay={0.08} className="lg:col-span-12">
            <article className="card-surface relative overflow-hidden p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full bg-gold/10 blur-3xl"
              />
              <div className="relative grid gap-7 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-royal text-gold-light">
                      <Icon name="badge" className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-text">
                        Patents &amp; intellectual property
                      </p>
                      <h3 className="mt-0.5 font-display text-xl font-bold tracking-[-0.015em] text-foreground">
                        {research.patents.description}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-bold text-emerald-800 dark:border-emerald-300/25 dark:text-emerald-300">
                      <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                      {research.patents.granted} Granted
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card-soft px-3.5 py-1.5 text-xs font-bold text-foreground">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
                      {research.patents.underExamination} Under examination
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card-soft px-3.5 py-1.5 text-xs font-bold text-foreground">
                      <Lightbulb className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                      {research.patents.focus}
                    </span>
                  </div>
                </div>

                <div className="bg-royal-mesh relative overflow-hidden rounded-2xl p-5 text-white shadow-soft sm:p-6">
                  <Quote
                    aria-hidden="true"
                    className="absolute right-4 top-4 h-10 w-10 text-white/10"
                  />
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-light">
                    Mentoring impact
                  </p>
                  <div className="mt-2 flex items-end gap-3">
                    <span className="font-display text-[2.75rem] font-extrabold leading-none tracking-[-0.035em] text-white">
                      {research.patents.mentoringStat.value}
                    </span>
                    <span className="pb-1 text-sm font-semibold leading-tight text-blue-100">
                      {research.patents.mentoringStat.label}
                    </span>
                  </div>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-blue-100/85">
                    {research.patents.mentoring}
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
