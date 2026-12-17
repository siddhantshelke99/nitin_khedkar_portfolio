import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/data/profile";

const { teaching } = profile;

export function TeachingPhilosophy() {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="bg-navy-mesh relative overflow-hidden py-20 text-white sm:py-24 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
        <div className="absolute -right-24 top-10 h-80 w-80 rounded-full border border-white/[0.07]" />
        <div className="absolute -right-8 top-28 h-52 w-52 rounded-full border border-gold/15" />
      </div>

      <div className="container-page relative">
        <SectionHeading
          tone="light"
          eyebrow="Teaching Philosophy"
          title={
            <span id="philosophy-heading">
              Learning that is <span className="text-gold-light">applied, active and industry-linked</span>
            </span>
          }
          description="Five principles shape how Dr. Khedkar designs curricula, classrooms and student experiences."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
          {teaching.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 0.06}
              className={index === teaching.length - 1 ? "h-full sm:col-span-2 lg:col-span-1" : "h-full"}
            >
              <article className="group relative flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.055] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/40 hover:bg-white/[0.09]">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gold/15 text-gold-light ring-1 ring-gold/25 transition-colors duration-300 group-hover:bg-gold group-hover:text-navy">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-display text-xs font-bold tracking-[0.22em] text-white/30"
                  >
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold leading-snug tracking-[-0.015em] text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-blue-100/75">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
