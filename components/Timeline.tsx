import { CalendarDays, Check, MapPin } from "lucide-react";

import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import type { ExperienceItem } from "@/data/profile";

export function Timeline({ items }: { items: ExperienceItem[] }) {
  return (
    <ol className="relative mx-auto mt-12 max-w-4xl">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <li key={`${item.organisation}-${item.period}`} className="relative pb-9 pl-14 last:pb-0 sm:pl-20">
            {!isLast ? (
              <span
                aria-hidden="true"
                className="absolute bottom-[-0.5rem] left-5 top-12 w-px -translate-x-1/2 bg-gradient-to-b from-royal/45 via-royal/25 to-gold/60 sm:left-6 sm:top-14"
              />
            ) : null}

            <span className="absolute left-0 top-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border-4 border-background bg-royal text-white shadow-[0_10px_24px_-10px_rgba(11,61,145,0.8)] sm:h-12 sm:w-12">
              <Icon name={item.icon} className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
            </span>

            <Reveal delay={index * 0.08}>
              <article className="card-surface relative overflow-hidden p-6 transition-shadow duration-300 hover:shadow-soft sm:p-8">
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-28 w-28 rounded-bl-[4rem] bg-gradient-to-bl from-royal/[0.06] to-transparent dark:from-white/[0.05]"
                />

                <div className="relative flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-royal/[0.07] px-3 py-1.5 text-xs font-bold tracking-wide text-brand dark:bg-white/[0.07]">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                    <MapPin className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                    {item.location}
                  </span>
                </div>

                <h3 className="relative mt-4 font-display text-xl font-bold leading-snug tracking-[-0.02em] text-foreground sm:text-[1.45rem]">
                  {item.organisation}
                </h3>

                <ul className="relative mt-4 space-y-2.5">
                  {item.roles.map((role) => (
                    <li
                      key={role}
                      className="relative pl-5 font-display text-[15px] font-semibold leading-snug text-foreground before:absolute before:left-0 before:top-[0.55em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-gold sm:text-base"
                    >
                      {role}
                    </li>
                  ))}
                </ul>

                <div className="relative mt-5 border-t border-line pt-5">
                  <ul className="space-y-3">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-3 text-[14.5px] leading-relaxed text-muted sm:text-[15px]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-royal/[0.08] text-brand dark:bg-white/[0.07]"
                        >
                          <Check className="h-3 w-3" strokeWidth={2.6} />
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
