import { Hero } from "@/components/Hero";
import { About, Experience, News, Publications, Recognition, Research, Skills, Spotlight, Vision } from "@/components/Sections";
import { doiUrl, publications } from "@/lib/content";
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

// Structured data for published works (helps search engines list his papers).
const articlesLd = publications
  .filter((p) => p.doi)
  .map((p) => ({
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: p.title,
    datePublished: p.year,
    author: (p.authors ?? "").split(", ").map((name) => ({ "@type": "Person", name })),
    isPartOf: { "@type": p.type === "Book Chapter" ? "Book" : "Periodical", name: p.venue },
    publisher: p.publisher ? { "@type": "Organization", name: p.publisher } : undefined,
    sameAs: doiUrl(p.doi!),
  }));

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, ...articlesLd]).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <About />
      <News />
      <Research />
      <Vision />
      <Spotlight />
      <Experience />
      <Publications />
      <Skills />
      <Recognition />
      <Contact />
    </>
  );
}
