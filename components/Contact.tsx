import { ArrowUpRight, ExternalLink, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { LinkedinIcon, ScholarIcon } from "./icons";

export function Contact() {
  const profiles = [
    { href: profile.links.scholar, label: "Google Scholar", icon: <ScholarIcon /> },
    { href: profile.links.linkedin, label: "LinkedIn", icon: <LinkedinIcon /> },
    { href: profile.links.orcid, label: "ORCID", icon: <ExternalLink className="size-5" aria-hidden /> },
    { href: profile.links.researchgate, label: "ResearchGate", icon: <ExternalLink className="size-5" aria-hidden /> },
  ].filter((p) => p.href);

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="hero-bg reveal relative overflow-hidden rounded-3xl p-8 text-cream shadow-2xl shadow-ink/30 md:p-14">
        <div className="bg-dots-light absolute inset-0 opacity-70" aria-hidden />
        <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-amber/20 blur-3xl" aria-hidden />
        <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-amber">
              <span className="h-px w-8 bg-amber" aria-hidden /> Contact
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight md:text-5xl">
              Let&apos;s collaborate on <span className="text-amber-200">better batteries</span>
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-cream/70">
              I welcome conversations about research collaborations, sodium-ion and solid-state battery materials, and
              opportunities in electrochemical energy storage.
            </p>
            <ul className="mt-8 space-y-3">
              {profile.emails.map((e) => (
                <li key={e}>
                  <a href={`mailto:${e}`} className="group inline-flex items-center gap-3 text-cream transition hover:text-amber">
                    <span className="glass flex size-10 items-center justify-center rounded-lg">
                      <Mail className="size-4" aria-hidden />
                    </span>
                    <span className="font-medium">{e}</span>
                    <ArrowUpRight className="size-4 opacity-0 transition group-hover:opacity-100" aria-hidden />
                  </a>
                </li>
              ))}
              <li className="inline-flex items-center gap-3 text-cream/70">
                <span className="glass flex size-10 items-center justify-center rounded-lg">
                  <MapPin className="size-4" aria-hidden />
                </span>
                {profile.location}
              </li>
            </ul>
            <a
              href={`mailto:${profile.emails[0]}`}
              className="mt-9 inline-flex items-center gap-2 rounded-lg bg-amber px-6 py-3 text-sm font-semibold text-deep shadow-lg shadow-amber/20 transition hover:-translate-y-0.5 hover:bg-amber-300"
            >
              <Mail className="size-4" aria-hidden /> Send an email
            </a>
          </div>
          <div className="glass h-fit rounded-2xl p-6 md:p-7">
            <h3 className="font-serif text-lg font-semibold">Academic profiles</h3>
            <ul className="mt-4 space-y-2">
              {profiles.map((p) => (
                <li key={p.label}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 transition hover:border-amber/60 hover:bg-white/10"
                  >
                    <span className="text-amber">{p.icon}</span>
                    <span className="font-medium">{p.label}</span>
                    <ExternalLink className="ml-auto size-4 text-cream/50" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
