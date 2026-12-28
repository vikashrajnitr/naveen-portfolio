import Link from "next/link";
import { ArrowRight, Award, FileText, Mail, MapPin } from "lucide-react";
import { highlights, profile } from "@/data/profile";
import { BatteryCell } from "./BatteryCell";
import { IonBackground } from "./IonBackground";
import { LinkedinIcon, ScholarIcon } from "./icons";

export function Hero() {
  return (
    <section className="hero-bg relative overflow-hidden">
      <div className="bg-dots-light absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />
      <IonBackground />
      {/* Soft fade behind the text so drifting ions never hurt readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-deep/75 via-deep/35 to-transparent" aria-hidden />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-14 pt-32 md:pt-40 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-amber/50 bg-amber/15 px-4 py-1.5 text-sm font-medium text-amber-100 shadow-lg shadow-amber/10 backdrop-blur">
            <Award className="size-4 text-amber" aria-hidden />
            <span className="font-semibold text-amber-200">{profile.scholarship}</span>
            <span className="text-amber-200/70">({profile.scholarshipShort})</span>
            <span className="hidden text-cream/40 sm:inline" aria-hidden>·</span>
            <span className="text-cream/90">PhD Research Scholar</span>
          </p>
          <h1 className="text-gradient mt-6 font-serif text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-lg font-medium text-teal-200 md:text-xl">
            {profile.title} <span className="text-cream/40">·</span>{" "}
            <span className="text-cream/85">Electrochemical Energy Storage</span>
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/70">{profile.tagline}</p>
          <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-cream/60">
            <span className="font-medium text-cream/85">{profile.lab}</span>
            <span aria-hidden>·</span>
            <span>{profile.university}</span>
            <span aria-hidden>·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3.5" aria-hidden /> {profile.location}
            </span>
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/#publications"
              className="inline-flex items-center gap-2 rounded-lg bg-amber px-5 py-3 text-sm font-semibold text-deep shadow-lg shadow-amber/20 transition hover:-translate-y-0.5 hover:bg-amber-300"
            >
              View publications <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a
              href={profile.links.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-cream transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              <ScholarIcon className="size-4" /> Google Scholar
            </a>
            {profile.cv && (
              <a
                href={profile.cv}
                download
                className="glass inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-cream transition hover:-translate-y-0.5 hover:bg-white/10"
              >
                <FileText className="size-4" aria-hidden /> CV
              </a>
            )}
            <a
              href={`mailto:${profile.emails[0]}`}
              aria-label="Email"
              className="glass rounded-lg p-3 text-cream/80 transition hover:-translate-y-0.5 hover:text-amber"
            >
              <Mail className="size-5" aria-hidden />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="glass rounded-lg p-3 text-cream/80 transition hover:-translate-y-0.5 hover:text-amber"
            >
              <LinkedinIcon />
            </a>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <BatteryCell />
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pb-16">
        <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.label} className="glass rounded-xl p-5 transition hover:-translate-y-1 hover:bg-white/10">
              <dt className="sr-only">{h.label}</dt>
              <dd className="font-serif text-xl font-semibold text-amber-200 md:text-2xl">{h.value}</dd>
              <dd className="mt-1 text-xs text-cream/65 md:text-sm">{h.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
