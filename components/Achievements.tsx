import { AchievementCard } from "@/components/AchievementCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/data/profile";

const { achievements } = profile;

export function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="border-y border-line bg-card-soft py-20 sm:py-24 lg:py-28"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="Flagship achievements"
          title={
            <span id="achievements-heading">
              Turning vision into{" "}
              <span className="text-brand">world-class infrastructure</span> and programmes
            </span>
          }
          description="From a ₹30-crore Centre of Excellence with Bajaj Auto to high-performance computing, advanced manufacturing facilities and industry-designed degrees."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {achievements.map((achievement, index) => (
            <Reveal
              key={achievement.title}
              delay={index * 0.06}
              className={achievement.featured ? "md:col-span-2 lg:col-span-6" : "lg:col-span-3"}
            >
              <AchievementCard achievement={achievement} className="h-full" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
