import { Award, Sparkles } from "lucide-react";

import { Icon } from "@/components/Icon";
import type { Achievement } from "@/data/profile";

export function AchievementCard({
  achievement,
  className = "",
}: {
  achievement: Achievement;
  className?: string;
}) {
  if (achievement.featured) {
    return (
      <article
        className={[
          "bg-royal-mesh group relative overflow-hidden rounded-3xl border border-white/10 p-6 text-white shadow-soft sm:p-8 lg:p-10",
          className,
        ].join(" ")}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:46px_46px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -top-12 h-48 w-48 rounded-full border border-gold/25"
        />

        <div className="relative grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold text-navy shadow-[0_12px_28px_-12px_rgba(245,166,35,0.9)]">
                <Icon name={achievement.icon} className="h-5 w-5" strokeWidth={2} />
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-gold-light ring-1 ring-white/15">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                Flagship partnership
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-bold leading-tight tracking-[-0.025em] text-white sm:text-[1.9rem]">
              {achievement.title}
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-blue-100/85 sm:text-base">
              {achievement.description}
            </p>
          </div>

          {achievement.metrics ? (
            <dl className="grid grid-cols-2 gap-3 sm:gap-4">
              {achievement.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl bg-white/[0.08] p-4 ring-1 ring-white/10 backdrop-blur-sm transition-colors duration-300 group-hover:bg-white/[0.11] sm:p-5"
                >
                  <dt className="block text-[10.5px] font-semibold uppercase leading-snug tracking-[0.1em] text-gold-light/90 sm:text-[11px]">
                    {metric.label}
                  </dt>
                  <dd className="mt-1.5 font-display text-2xl font-extrabold leading-none tracking-[-0.02em] text-white sm:text-[2rem]">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </article>
    );
  }

  return (
    <article
      className={[
        "card-surface group relative flex h-full flex-col overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-royal/30 hover:shadow-soft sm:p-7",
        className,
      ].join(" ")}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-royal via-royal-light to-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="flex items-start justify-between gap-4">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-royal/[0.07] text-brand ring-1 ring-royal/10 transition-all duration-300 group-hover:bg-royal group-hover:text-white dark:bg-white/[0.06] dark:ring-white/10 dark:group-hover:bg-royal">
          <Icon name={achievement.icon} className="h-[22px] w-[22px]" />
        </span>
        <Sparkles
          aria-hidden="true"
          className="h-4 w-4 text-muted/50 transition-colors duration-300 group-hover:text-accent-text"
        />
      </div>

      <h3 className="mt-5 font-display text-lg font-bold leading-snug tracking-[-0.015em] text-foreground sm:text-xl">
        {achievement.title}
      </h3>
      <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{achievement.description}</p>

      {achievement.tags?.length ? (
        <ul className="mt-5 flex flex-wrap gap-2 pt-1">
          {achievement.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-line bg-card-soft px-2.5 py-1 text-[11.5px] font-semibold text-foreground/80"
            >
              {tag}
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
