"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

import { Icon } from "@/components/Icon";
import { profile } from "@/data/profile";

function CountUp({
  value,
  suffix,
  start,
}: {
  value: number;
  suffix: string;
  start: boolean;
}) {
  const [display, setDisplay] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!start) return;

    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    const duration = 1500 + Math.min(value, 200) * 3;
    const startedAt = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, value, prefersReducedMotion]);

  return (
    <>
      {display}
      {suffix}
    </>
  );
}

export function StatsCounter() {
  const gridRef = useRef<HTMLUListElement>(null);
  const inView = useInView(gridRef, { once: true, amount: 0.3 });

  return (
    <section aria-label="Career at a glance" className="relative z-20 pb-4 pt-0 sm:pb-6">
      <div className="container-page">
        <div className="bg-royal-mesh relative overflow-hidden rounded-[2rem] px-5 py-7 text-white shadow-[0_30px_70px_-30px_rgba(7,34,82,0.65)] sm:px-8 sm:py-9 lg:px-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:44px_44px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -top-14 h-44 w-44 rounded-full border border-gold/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent"
          />

          <div className="relative mb-5 flex items-center justify-between gap-4 sm:mb-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-gold-light">
              Career at a glance
            </p>
            <p className="hidden text-xs font-medium text-blue-100/75 sm:block">
              26+ years of academic leadership, research and industry engagement
            </p>
          </div>

          <ul
            ref={gridRef}
            className="relative grid grid-cols-2 gap-y-7 sm:grid-cols-3 lg:grid-cols-6 lg:gap-y-0"
          >
            {profile.stats.map((stat) => (
              <li
                key={stat.label}
                aria-label={`${stat.value}${stat.suffix} ${stat.label}`}
                className="flex flex-col items-center px-2 text-center lg:border-l lg:border-white/12 lg:px-3 lg:first:border-l-0"
              >
                <span className="mb-2.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-gold-light ring-1 ring-white/10">
                  <Icon name={stat.icon} className="h-[18px] w-[18px]" />
                </span>
                <span
                  aria-hidden="true"
                  className="font-display text-[2.1rem] font-extrabold leading-none tracking-[-0.03em] text-white sm:text-[2.4rem] lg:text-[2.2rem] xl:text-[2.5rem]"
                >
                  <CountUp value={stat.value} suffix={stat.suffix} start={inView} />
                </span>
                <span
                  aria-hidden="true"
                  className="mt-2 text-[11px] font-semibold uppercase leading-tight tracking-[0.1em] text-blue-100/85 sm:text-[11.5px]"
                >
                  {stat.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
