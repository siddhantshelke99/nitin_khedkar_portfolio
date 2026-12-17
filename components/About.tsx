import { ArrowRight, Check, Sparkles } from "lucide-react";

import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/data/profile";

const { about } = profile;

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="About"
          title={
            <span id="about-heading">
              Engineering education, built for{" "}
              <span className="text-brand">what comes next</span>
            </span>
          }
          description="An academic leader, educator and researcher who connects the classroom, the laboratory and the factory floor."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-7">
          <Reveal className="lg:col-span-7">
            <article className="card-surface relative flex h-full flex-col overflow-hidden p-6 sm:p-8 lg:p-9">
              <div
                aria-hidden="true"
                className="absolute -right-14 -top-14 h-44 w-44 rounded-full bg-gold/10 blur-2xl"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-7 top-5 font-display text-[5.5rem] font-extrabold leading-none text-royal/[0.06] dark:text-white/[0.06]"
              >
                &ldquo;
              </span>

              <div className="relative space-y-4">
                {about.paragraphs.map((paragraph, index) => (
                  <p
                    key={paragraph}
                    className={[
                      "text-[15.5px] leading-[1.8] sm:text-[1.02rem]",
                      index === 0 ? "text-foreground/90" : "text-muted",
                    ].join(" ")}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="relative mt-8 border-t border-line pt-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent-text">
                  Focus areas
                </p>
                <ul className="mt-3.5 flex flex-wrap gap-2">
                  {about.focusAreas.map((area) => (
                    <li key={area} className="chip">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-gold"
                      />
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <article className="bg-royal-mesh relative flex h-full flex-col overflow-hidden rounded-3xl p-6 text-white shadow-soft sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-64 rounded-full border border-white/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -right-8 h-40 w-40 rounded-full border border-gold/30"
              />

              <div className="relative flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-gold-light ring-1 ring-white/15">
                  <Icon name="building" className="h-3.5 w-3.5" />
                  Current role
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-100/85">
                  <Icon name="badge" className="h-3.5 w-3.5 text-gold-light" />
                  {about.currentRole.since}
                </span>
              </div>

              <h3 className="relative mt-6 font-display text-[1.6rem] font-bold leading-tight tracking-[-0.02em] text-white sm:text-[1.8rem]">
                Dean – Integrated Education &amp; Upskilling
                <span className="mt-1 block text-blue-100">Director – School of Polytechnic</span>
              </h3>
              <p className="relative mt-3 text-sm font-medium text-blue-100/85">
                {about.currentRole.organisation}
              </p>

              <ul className="relative mt-6 space-y-3 border-t border-white/15 pt-6">
                {about.currentRole.scope.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-blue-50">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold-light"
                    >
                      <Check className="h-3 w-3" strokeWidth={2.6} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="mt-6 lg:mt-7">
          <article className="card-surface relative overflow-hidden p-6 sm:p-8 lg:p-9">
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-royal via-royal-light to-gold"
            />
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.12fr] lg:gap-12">
              <div>
                <p className="eyebrow">NEP 2020 aligned</p>
                <h3 className="mt-3 font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-foreground sm:text-[1.7rem]">
                  {about.framework.title}
                </h3>
                <p className="mt-3.5 text-[15px] leading-relaxed text-muted">
                  {about.framework.caption}
                </p>
              </div>

              <div>
                <ol className="flex items-stretch gap-1.5 sm:gap-2.5" aria-label="Progression pathway">
                  {about.framework.steps.map((step, index) => (
                    <li key={step.label} className="flex min-w-0 flex-1 items-center gap-1.5 sm:gap-2.5">
                      <div className="min-w-0 flex-1 rounded-2xl border border-line bg-card-soft px-2 py-3.5 text-center sm:px-3 sm:py-4">
                        <span className="font-display text-[10px] font-bold tracking-[0.2em] text-accent-text">
                          0{index + 1}
                        </span>
                        <p className="mt-1.5 font-display text-[15px] font-bold leading-tight text-foreground sm:text-lg">
                          {step.label}
                        </p>
                        <p className="mt-1 text-[10.5px] font-medium leading-tight text-muted sm:text-xs">
                          {step.note}
                        </p>
                      </div>
                      {index < about.framework.steps.length - 1 ? (
                        <ArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-accent-text sm:h-5 sm:w-5"
                        />
                      ) : null}
                    </li>
                  ))}
                </ol>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 pr-1 text-xs font-bold uppercase tracking-[0.14em] text-muted">
                    <Sparkles className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                    Emerging areas
                  </span>
                  {about.framework.emergingAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full bg-royal/[0.07] px-3 py-1 text-xs font-semibold text-brand dark:bg-white/[0.07]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
