import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { profile } from "@/data/profile";

const { memberships } = profile;

export function Memberships() {
  return (
    <section
      id="memberships"
      aria-labelledby="memberships-heading"
      className="py-16 sm:py-20"
    >
      <div className="container-page">
        <Reveal>
          <div className="card-surface flex flex-col gap-7 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:p-9">
            <div className="max-w-md shrink-0">
              <p className="eyebrow">Professional Memberships</p>
              <h2
                id="memberships-heading"
                className="mt-3 font-display text-2xl font-bold leading-tight tracking-[-0.025em] text-foreground sm:text-[1.7rem]"
              >
                Connected to leading professional bodies
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                Professional engagement across engineering, design, technology and automation.
              </p>
            </div>

            <ul className="grid flex-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {memberships.map((membership) => (
                <li
                  key={membership.name}
                  className="flex items-center gap-3 rounded-2xl border border-line bg-card-soft px-4 py-3.5 transition-colors duration-200 hover:border-royal/30"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-royal/[0.08] text-brand dark:bg-white/[0.07]">
                    <Icon name={membership.icon} className="h-[18px] w-[18px]" />
                  </span>
                  <span className="font-display text-[13.5px] font-semibold leading-snug text-foreground">
                    {membership.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
