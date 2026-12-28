import Link from "next/link";
import { ArrowRight, FileText, Mail, MapPin } from "lucide-react";
import { highlights, profile } from "@/data/profile";
import { IonBackground } from "./IonBackground";
import { LinkedinIcon, ScholarIcon } from "./icons";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="bg-dots absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />
      <IonBackground />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-bg via-bg/85 to-bg/30" />

      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-32 md:pb-20 md:pt-40">
        <p className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-surface/80 px-3 py-1 text-xs font-medium text-accent backdrop-blur">
          <span className="size-1.5 rounded-full bg-accent-2" aria-hidden />
          {profile.position}
        </p>
        <h1 className="mt-6 font-serif text-5xl font-semibold tracking-tight text-ink md:text-7xl">{profile.name}</h1>
        <p className="mt-3 text-lg font-medium text-accent md:text-xl">
          {profile.title} <span className="text-muted">·</span>{" "}
          <span className="text-fg/80">Electrochemical Energy Storage</span>
        </p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{profile.tagline}</p>
        <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
          <span className="font-medium text-fg/80">{profile.lab}</span>
          <span aria-hidden>·</span>
          <span>{profile.university}</span>
          <span aria-hidden>·</span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="size-3.5" aria-hidden /> {profile.location}
          </span>
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/#publications"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink"
          >
            View publications <ArrowRight className="size-4" aria-hidden />
          </Link>
          <a
            href={profile.links.scholar}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-fg transition hover:border-accent hover:text-accent"
          >
            <ScholarIcon className="size-4" /> Google Scholar
          </a>
          {profile.cv && (
            <a
              href={profile.cv}
              download
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-fg transition hover:border-accent hover:text-accent"
            >
              <FileText className="size-4" aria-hidden /> CV
            </a>
          )}
          <a
            href={`mailto:${profile.emails[0]}`}
            aria-label="Email"
            className="rounded-md border border-border bg-surface p-2.5 text-muted transition hover:border-accent hover:text-accent"
          >
            <Mail className="size-5" aria-hidden />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="rounded-md border border-border bg-surface p-2.5 text-muted transition hover:border-accent hover:text-accent"
          >
            <LinkedinIcon />
          </a>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.label} className="bg-surface/95 p-5">
              <dt className="sr-only">{h.label}</dt>
              <dd className="font-serif text-xl font-semibold text-ink md:text-2xl">{h.value}</dd>
              <dd className="mt-1 text-xs text-muted md:text-sm">{h.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
