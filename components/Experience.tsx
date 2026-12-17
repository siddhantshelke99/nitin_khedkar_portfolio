import { SectionHeading } from "@/components/SectionHeading";
import { Timeline } from "@/components/Timeline";
import { profile } from "@/data/profile";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="bg-dots absolute right-0 top-16 h-52 w-40 opacity-60 [mask-image:linear-gradient(to_left,black,transparent)]" />
      </div>

      <div className="container-page">
        <SectionHeading
          eyebrow="Experience"
          title={
            <span id="experience-heading">
              A journey across academia and{" "}
              <span className="text-brand">institution building</span>
            </span>
          }
          description="More than two decades of academic leadership, teaching and research — from building departments and laboratories to leading a university school."
        />
        <Timeline items={profile.experience} />
      </div>
    </section>
  );
}
