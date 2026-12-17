import dynamic from "next/dynamic";

import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { StatsCounter } from "@/components/StatsCounter";
import { profile } from "@/data/profile";

function SectionLoader({ label }: { label: string }) {
  return (
    <div className="container-page py-24" role="status" aria-label={`Loading ${label}`}>
      <div className="h-3 w-28 animate-pulse rounded-full bg-card-soft" />
      <div className="mt-5 h-9 w-2/3 animate-pulse rounded-2xl bg-card-soft" />
      <div className="mt-4 h-4 w-1/2 animate-pulse rounded-full bg-card-soft" />
    </div>
  );
}

// Below-the-fold sections are split into their own client chunks and hydrated lazily.
const About = dynamic(() => import("@/components/About").then((mod) => mod.About), {
  loading: () => <SectionLoader label="About" />,
});
const Education = dynamic(() => import("@/components/Education").then((mod) => mod.Education), {
  loading: () => <SectionLoader label="Education" />,
});
const Experience = dynamic(
  () => import("@/components/Experience").then((mod) => mod.Experience),
  { loading: () => <SectionLoader label="Experience" /> },
);
const Achievements = dynamic(
  () => import("@/components/Achievements").then((mod) => mod.Achievements),
  { loading: () => <SectionLoader label="Achievements" /> },
);
const ResearchSection = dynamic(
  () => import("@/components/ResearchSection").then((mod) => mod.ResearchSection),
  { loading: () => <SectionLoader label="Research and innovation" /> },
);
const Books = dynamic(() => import("@/components/Books").then((mod) => mod.Books), {
  loading: () => <SectionLoader label="Books" />,
});
const Leadership = dynamic(
  () => import("@/components/Leadership").then((mod) => mod.Leadership),
  { loading: () => <SectionLoader label="Academic leadership" /> },
);
const TeachingPhilosophy = dynamic(
  () => import("@/components/TeachingPhilosophy").then((mod) => mod.TeachingPhilosophy),
  { loading: () => <SectionLoader label="Teaching philosophy" /> },
);
const Memberships = dynamic(
  () => import("@/components/Memberships").then((mod) => mod.Memberships),
  { loading: () => <SectionLoader label="Professional memberships" /> },
);
const Contact = dynamic(() => import("@/components/Contact").then((mod) => mod.Contact), {
  loading: () => <SectionLoader label="Contact" />,
});

const siteUrl = profile.site.url;

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.person.name,
  url: siteUrl,
  image: `${siteUrl}${profile.person.photo}`,
  description: profile.site.description,
  jobTitle: profile.person.roleLines,
  telephone: profile.contact.phoneRaw,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kothrud",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  worksFor: {
    "@type": "CollegeOrUniversity",
    name: "MIT World Peace University",
    alternateName: "MIT-WPU",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kothrud",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  },
  alumniOf: profile.education.map((item) => ({
    "@type": "CollegeOrUniversity",
    name: item.institution,
  })),
  knowsAbout: profile.research.interests,
};

export default function HomePage() {
  return (
    <>
      <main id="main-content">
        <Hero />
        <StatsCounter />
        <About />
        <Education />
        <Experience />
        <Achievements />
        <ResearchSection />
        <Books />
        <Leadership />
        <TeachingPhilosophy />
        <Memberships />
        <Contact />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
    </>
  );
}
