import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/data/profile";

const { leadership } = profile;

export function Leadership() {
  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="bg-dots absolute right-0 top-20 h-56 w-44 opacity-60 [mask-image:linear-gradient(to_left,black,transparent)]" />
      </div>

      <div className="container-page">
        <SectionHeading
          eyebrow="Academic Leadership & Administration"
          title={
            <span id="leadership-heading">
              Building systems that help institutions and{" "}
              <span className="text-brand">learners thrive</span>
            </span>
          }
          description="Quality assurance, accreditation, academic governance and NEP 2020 reforms — with a focus on measurable, lasting improvement."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {leadership.map((item, index) => (
            <Reveal
              key={item.title}
              delay={(index % 3) * 0.06}
              className={item.wide ? "md:col-span-2 lg:col-span-3" : "h-full"}
            >
              <article
                className={[
                  "card-surface group relative h-full overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:border-royal/30 hover:shadow-soft sm:p-7",
                  item.wide
                    ? "flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between lg:px-9"
                    : "flex flex-col",
                ].join(" ")}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-royal via-royal-light to-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className={item.wide ? "max-w-3xl" : ""}>
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-royal/[0.07] text-brand ring-1 ring-royal/10 transition-all duration-300 group-hover:bg-royal group-hover:text-white dark:bg-white/[0.06] dark:ring-white/10">
                      <Icon name={item.icon} className="h-[22px] w-[22px]" />
                    </span>

                    {!item.wide && item.stat ? (
                      <span className="flex items-baseline gap-1.5 rounded-full border border-line bg-card-soft px-3 py-1.5">
                        <span className="font-display text-lg font-extrabold leading-none text-brand">
                          {item.stat}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-muted">
                          {item.statLabel}
                        </span>
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold leading-snug tracking-[-0.015em] text-foreground sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{item.description}</p>
                </div>

                {item.wide && item.stat ? (
                  <div className="flex shrink-0 items-center gap-4 rounded-2xl bg-royal-mesh px-5 py-4 text-white shadow-[0_18px_36px_-20px_rgba(11,61,145,0.8)] sm:min-w-[170px]">
                    <span className="font-display text-4xl font-extrabold leading-none text-gold-light">
                      {item.stat}
                    </span>
                    <span className="max-w-[92px] text-[11px] font-bold uppercase leading-snug tracking-[0.12em] text-blue-100">
                      {item.statLabel}
                    </span>
                  </div>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
