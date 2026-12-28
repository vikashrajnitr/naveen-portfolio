import { Hero } from "@/components/Hero";
import { About, Experience, Publications, Recognition, Research, Skills, Spotlight } from "@/components/Sections";
import { Contact } from "@/components/Contact";
import { profile } from "@/data/profile";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.position,
  url: profile.siteUrl,
  email: `mailto:${profile.emails[0]}`,
  affiliation: { "@type": "CollegeOrUniversity", name: profile.university },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Indian Institute of Technology Bhilai" },
  knowsAbout: ["Sodium-ion batteries", "Hard carbon anodes", "Solid-state batteries", "Electrochemistry"],
  sameAs: Object.values(profile.links).filter(Boolean),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <About />
      <Research />
      <Spotlight />
      <Experience />
      <Publications />
      <Skills />
      <Recognition />
      <Contact />
    </>
  );
}
