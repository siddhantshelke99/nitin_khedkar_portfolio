import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/data/profile";

const { education } = profile;

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-y border-line bg-card-soft py-20 sm:py-24"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="Education"
          title={<span id="education-heading">Academic foundation</span>}
          description="Doctoral and postgraduate training in mechanical and production engineering."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:gap-6">
          {education.map((item, index) => (
            <Reveal key={`${item.degree}-${item.year}`} delay={index * 0.08}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-line bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-royal/30 hover:shadow-soft sm:p-8">
                <div
                  aria-hidden="true"
                  className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-royal/[0.05] transition-transform duration-500 group-hover:scale-125 dark:bg-white/[0.04]"
                />
                <div className="relative flex items-center justify-between gap-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-royal/[0.08] text-brand ring-1 ring-royal/10 dark:bg-white/[0.06] dark:ring-white/10">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1.5 font-display text-sm font-bold text-accent-text">
                    {item.year}
                  </span>
                </div>

                <h3 className="relative mt-6 font-display text-[1.45rem] font-bold leading-snug tracking-[-0.02em] text-foreground sm:text-2xl">
                  {item.degree}{" "}
                  <span className="text-brand">in {item.field}</span>
                </h3>
                <p className="relative mt-3 flex items-start gap-2.5 text-[15px] leading-relaxed text-muted">
                  <Icon name="university" className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" />
                  {item.institution}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
