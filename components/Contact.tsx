import { ExternalLink, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { LinkedinIcon, ScholarIcon } from "./icons";
import { Section } from "./Section";

export function Contact() {
  const profiles = [
    { href: profile.links.scholar, label: "Google Scholar", icon: <ScholarIcon /> },
    { href: profile.links.linkedin, label: "LinkedIn", icon: <LinkedinIcon /> },
    { href: profile.links.orcid, label: "ORCID", icon: <ExternalLink className="size-5" aria-hidden /> },
    { href: profile.links.researchgate, label: "ResearchGate", icon: <ExternalLink className="size-5" aria-hidden /> },
  ].filter((p) => p.href);

  return (
    <Section id="contact" kicker="Contact" title="Get in touch">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="reveal rounded-xl border border-border bg-surface p-6 md:p-8">
          <p className="text-lg leading-relaxed text-muted">
            I welcome conversations about research collaborations, sodium-ion and solid-state battery materials,
            and opportunities in electrochemical energy storage.
          </p>
          <ul className="mt-6 space-y-3">
            {profile.emails.map((e) => (
              <li key={e}>
                <a href={`mailto:${e}`} className="inline-flex items-center gap-3 text-fg transition hover:text-accent">
                  <Mail className="size-5 text-accent" aria-hidden />
                  <span className="font-medium">{e}</span>
                </a>
              </li>
            ))}
            <li className="inline-flex items-center gap-3 text-muted">
              <MapPin className="size-5 text-accent" aria-hidden /> {profile.location}
            </li>
          </ul>
          <a
            href={`mailto:${profile.emails[0]}`}
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink"
          >
            <Mail className="size-4" aria-hidden /> Send an email
          </a>
        </div>
        <div className="reveal rounded-xl border border-border bg-surface p-6 md:p-8">
          <h3 className="font-serif text-lg font-semibold text-ink">Academic profiles</h3>
          <ul className="mt-4 space-y-2">
            {profiles.map((p) => (
              <li key={p.label}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg border border-border px-4 py-3 text-fg transition hover:border-accent hover:text-accent"
                >
                  <span className="text-accent">{p.icon}</span>
                  <span className="font-medium">{p.label}</span>
                  <ExternalLink className="ml-auto size-4 text-muted" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
