"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  GraduationCap,
  Sparkles,
} from "lucide-react";

import { profile } from "@/data/profile";

const { person, stats } = profile;

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const headlineWords = person.name.split(" ");
  const yearsStat = stats[0];

  const entrance = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          variants: fadeUp,
          initial: "hidden",
          animate: "visible",
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden pb-20 pt-28 sm:pb-24 sm:pt-36 lg:pb-28 lg:pt-40"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(58rem_36rem_at_88%_6%,rgba(46,103,200,0.18),transparent_62%),radial-gradient(34rem_26rem_at_4%_92%,rgba(245,166,35,0.14),transparent_65%)] dark:bg-[radial-gradient(58rem_36rem_at_88%_6%,rgba(46,103,200,0.28),transparent_62%),radial-gradient(34rem_26rem_at_4%_92%,rgba(245,166,35,0.1),transparent_65%)]" />
        <div className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_88%)]" />
        <div className="bg-dots absolute right-0 top-28 h-64 w-44 opacity-70 [mask-image:linear-gradient(to_left,black,transparent)]" />
        <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-royal-light/10 blur-3xl" />
      </div>

      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
        <div className="relative z-10 text-center lg:text-left">
          <motion.div {...entrance(0)}>
            <p className="inline-flex items-center gap-2 rounded-full border border-royal/15 bg-card/80 px-4 py-2 text-[12px] font-semibold tracking-wide text-brand shadow-[0_8px_24px_-18px_rgba(7,34,82,0.5)] backdrop-blur sm:text-[13px] dark:border-white/10">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-gold opacity-70 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
              </span>
              MIT World Peace University · Pune
            </p>
          </motion.div>

          <motion.h1
            id="hero-heading"
            {...entrance(0.08)}
            className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-foreground sm:text-6xl lg:text-[4.35rem] xl:text-[4.8rem]"
          >
            {headlineWords.slice(0, -1).join(" ")}{" "}
            <span className="text-gradient-brand">{headlineWords[headlineWords.length - 1]}</span>
          </motion.h1>

          <motion.div {...entrance(0.16)} className="mt-6">
            <p className="font-display text-[1.05rem] font-bold leading-snug tracking-[-0.01em] text-foreground sm:text-xl">
              {person.roleLines[0]}
            </p>
            <p className="mt-1.5 font-display text-[1.05rem] font-bold leading-snug tracking-[-0.01em] text-foreground sm:text-xl">
              {person.roleLines[1]}
            </p>
          </motion.div>

          <motion.div {...entrance(0.22)} className="mt-6">
            <span
              aria-hidden="true"
              className="mx-auto block h-1 w-12 rounded-full bg-gold lg:mx-0"
            />
            <p className="mt-4 font-display text-xl font-semibold leading-snug tracking-[-0.015em] text-foreground sm:text-2xl">
              {person.tagline}
            </p>
          </motion.div>

          <motion.p
            {...entrance(0.28)}
            className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base lg:mx-0"
          >
            {person.intro}
          </motion.p>

          <motion.div
            {...entrance(0.34)}
            className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start"
          >
            <a href={person.profilePdf} download className="btn btn-primary">
              <Download className="h-[18px] w-[18px]" aria-hidden="true" />
              Download Profile (PDF)
            </a>
            <a href="#contact" className="btn btn-outline">
              Get in Touch
              <ArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
          </motion.div>

          <motion.ul
            {...entrance(0.4)}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] font-medium text-muted lg:justify-start"
          >
            <li className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-accent-text" aria-hidden="true" />
              26+ years in academia
            </li>
            <li className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-accent-text" aria-hidden="true" />
              1 year in industry
            </li>
            <li className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-accent-text" aria-hidden="true" />
              Pune, Maharashtra
            </li>
          </motion.ul>
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[420px]"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-1/2 h-[108%] w-[108%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(46,103,200,0.28)_0%,rgba(46,103,200,0.08)_45%,transparent_70%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(46,103,200,0.4)_0%,rgba(46,103,200,0.12)_45%,transparent_70%)]" />
          </div>

          <div className="relative aspect-square">
            <div
              aria-hidden="true"
              className="animate-spin-slow absolute -inset-4 rounded-full border border-dashed border-royal/25 dark:border-white/15"
            />
            <div
              aria-hidden="true"
              className="absolute -inset-1.5 rounded-full border border-gold/55"
            />

            <div className="relative h-full w-full overflow-hidden rounded-full border-[6px] border-royal bg-card shadow-[0_34px_80px_-30px_rgba(11,61,145,0.75)] ring-4 ring-gold/20 dark:border-[#7FB0FF] dark:ring-gold/15">
              <Image
                src={person.photo}
                alt={person.photoAlt}
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 640px) 300px, (max-width: 1024px) 380px, 430px"
                className="object-cover"
              />
            </div>

          </div>

          <div className="relative z-20 -mt-12 grid grid-cols-2 gap-2.5 px-1 sm:-mt-14 sm:gap-3.5 sm:px-3">
            <div className="animate-float-soft flex items-center justify-center gap-2.5 rounded-2xl border border-line bg-card/95 px-3 py-3 shadow-soft backdrop-blur sm:justify-start sm:gap-3 sm:px-4">
              <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal text-gold-light lg:flex">
                <Sparkles className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-lg font-extrabold leading-none text-foreground">
                  {yearsStat.value}
                  {yearsStat.suffix}
                </span>
                <span className="mt-1 block text-[10.5px] font-medium leading-tight text-muted sm:text-[11.5px]">
                  Years of Experience
                </span>
              </span>
            </div>

            <div className="animate-float-delayed flex items-center justify-center gap-2.5 rounded-2xl border border-line bg-card/95 px-3 py-3 shadow-soft backdrop-blur sm:justify-start sm:gap-3 sm:px-4">
              <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-accent-text lg:flex">
                <GraduationCap className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[10.5px] font-bold uppercase leading-tight tracking-[0.08em] text-accent-text sm:text-[11px]">
                  Dean &amp; Director
                </span>
                <span className="mt-0.5 block text-[11.5px] font-semibold leading-tight text-foreground sm:text-xs">
                  MIT-WPU, Pune
                </span>
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
