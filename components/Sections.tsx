import {
  ArrowRight,
  Atom,
  Award,
  BatteryCharging,
  BatteryFull,
  BookOpen,
  Droplets,
  ExternalLink,
  FileText,
  FlaskConical,
  Flame,
  GraduationCap,
  Languages,
  Layers,
  Leaf,
  Microscope,
  Mic,
  Monitor,
  Newspaper,
  Sparkles,
  TestTube,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { about, awards, events, interests, languages, profile, skills, timeline } from "@/data/profile";
import { OWNER_AUTHOR, publications, type Publication } from "@/lib/content";
import { Section, Tag } from "./Section";

const interestIcons: Record<string, LucideIcon> = {
  "Sodium-Ion Batteries": BatteryCharging,
  "Lithium-Ion Batteries": BatteryFull,
  "Solid-State Batteries": Layers,
  "Hard Carbon Anodes": Leaf,
  "MXene-Based Hybrids": Sparkles,
  Supercapacitors: Zap,
  "Green Hydrogen": Droplets,
  "Functional Nanomaterials": Atom,
};

const skillIcons: Record<string, LucideIcon> = {
  "Electrochemical Techniques": Zap,
  "Material Characterization": Microscope,
  "Experimental Skills": TestTube,
  Software: Monitor,
};

const pubStyle: Record<Publication["type"], { icon: LucideIcon; bar: string }> = {
  "Research Article": { icon: FileText, bar: "from-amber to-accent-2" },
  "Book Chapter": { icon: BookOpen, bar: "from-accent to-teal-400" },
  "Review Article": { icon: Newspaper, bar: "from-ink to-accent" },
};

export function About() {
  return (
    <Section id="about" kicker="About" title="Materials for the next generation of batteries">
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="reveal space-y-5 text-lg leading-relaxed text-muted">
          {about.map((p, i) => (
            <p key={p.slice(0, 24)} className={i === 0 ? "text-xl text-fg/90" : ""}>
              {p}
            </p>
          ))}
        </div>
        <aside className="reveal relative h-fit overflow-hidden rounded-2xl bg-ink p-7 text-cream shadow-xl shadow-ink/20">
          <div className="bg-dots-light absolute inset-0 opacity-60" aria-hidden />
          <div className="relative">
            <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-amber">
              <FlaskConical className="size-4" aria-hidden /> Current affiliation
            </h3>
            <p className="mt-4 font-serif text-2xl font-semibold">{profile.lab}</p>
            <p className="mt-2 text-sm leading-relaxed text-cream/70">{profile.department}</p>
            <p className="mt-1 text-sm leading-relaxed text-cream/70">
              {profile.university}, {profile.location}
            </p>
            <div className="mt-6 border-t border-white/15 pt-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-amber">Research domain</p>
              <p className="mt-2 text-sm text-cream/85">Materials Chemistry & Electrochemical Energy Storage</p>
            </div>
          </div>
        </aside>
      </div>
    </Section>
  );
}

export function Research() {
  return (
    <Section
      id="research"
      kicker="Research interests"
      title="What I work on"
      intro="From sustainable carbon anodes to solid-state cells: materials that make batteries cheaper, safer and greener."
      tinted
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {interests.map((it, i) => {
          const Icon = interestIcons[it.title] ?? Atom;
          const featured = i < 4;
          return (
            <li
              key={it.title}
              className="reveal group relative overflow-hidden rounded-2xl border border-border bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/10"
            >
              <span
                className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-accent to-amber transition-transform duration-300 group-hover:scale-x-100"
                aria-hidden
              />
              <span
                className={`flex size-11 items-center justify-center rounded-xl transition group-hover:scale-110 ${
                  featured ? "bg-accent text-white" : "bg-amber/15 text-accent-2"
                }`}
              >
                <Icon className="size-5" aria-hidden />
              </span>
              <h3 className="mt-4 font-semibold text-ink">{it.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{it.detail}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

export function Spotlight() {
  const steps = [
    { icon: Leaf, title: "Bio-waste", detail: "Low-cost biomass precursors" },
    { icon: Flame, title: "Carbonization", detail: "Synthesis of disordered hard carbon" },
    { icon: Microscope, title: "Characterization", detail: "XRD · Raman · FE-SEM · TEM · FTIR" },
    { icon: BatteryCharging, title: "Na-ion coin cells", detail: "CV · GCD · EIS testing" },
  ];
  return (
    <section className="relative overflow-hidden hero-bg text-cream">
      <div className="bg-dots-light absolute inset-0 opacity-70" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-24">
        <div className="reveal max-w-3xl">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-amber">
            <span className="h-px w-8 bg-amber" aria-hidden /> Thesis spotlight · IIT Bhilai
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight md:text-4xl">
            Turning bio-waste into battery anodes
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-cream/70">
            Development of bio-waste-derived hard carbon anode materials for sodium-ion batteries: a sustainable
            path from agricultural waste to energy storage.
          </p>
        </div>
        <ol className="mt-12 grid gap-4 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="reveal relative">
              <div className="glass h-full rounded-2xl p-6 transition hover:-translate-y-1 hover:bg-white/10">
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-amber text-deep">
                    <s.icon className="size-5" aria-hidden />
                  </span>
                  <span className="font-serif text-3xl font-semibold text-white/15">0{i + 1}</span>
                </div>
                <h3 className="mt-4 font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm text-cream/65">{s.detail}</p>
              </div>
              {i < steps.length - 1 && (
                <ArrowRight
                  className="absolute -right-3.5 top-1/2 z-10 hidden size-5 -translate-y-1/2 text-amber md:block"
                  aria-hidden
                />
              )}
            </li>
          ))}
        </ol>
        <p className="reveal mt-8 text-sm text-cream/60">
          Manuscript under review: <em className="text-cream/85">Energy Storage Materials</em> (2026)
        </p>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <Section id="experience" kicker="Education & research experience" title="Academic journey">
      <ol className="relative space-y-8 pl-10">
        <span
          className="absolute left-[11px] top-2 bottom-2 w-0.5 rounded-full bg-gradient-to-b from-amber via-accent to-border"
          aria-hidden
        />
        {timeline.map((item, i) => (
          <li key={item.title} className="reveal relative">
            <span
              className={`absolute -left-10 top-5 flex size-6 items-center justify-center rounded-full ring-4 ring-bg ${
                i === 0 ? "bg-amber" : "bg-accent"
              }`}
            >
              <GraduationCap className="size-3 text-white" aria-hidden />
            </span>
            <div className="rounded-2xl border border-border bg-surface p-6 transition hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5 md:p-7">
              <span
                className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                  i === 0 ? "bg-amber/15 text-accent-2" : "bg-accent/10 text-accent"
                }`}
              >
                {item.period}
              </span>
              <h3 className="mt-3 font-serif text-xl font-semibold text-ink md:text-2xl">{item.title}</h3>
              <p className="mt-1 font-medium text-fg/85">{item.org}</p>
              <p className="mt-0.5 text-sm text-muted">{item.place}</p>
              {item.description && <p className="mt-4 leading-relaxed text-fg/85">{item.description}</p>}
              {item.points && (
                <ul className="mt-4 grid gap-2 md:grid-cols-2">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex gap-3 rounded-lg bg-surface-2/60 p-3 text-sm leading-relaxed text-muted">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                      {pt}
                    </li>
                  ))}
                </ul>
              )}
              {item.tags && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Authors({ authors }: { authors: string }) {
  const parts = authors.split(OWNER_AUTHOR);
  return (
    <>
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && (
            <strong className="font-semibold text-ink underline decoration-amber decoration-2 underline-offset-2">
              {OWNER_AUTHOR}
            </strong>
          )}
        </span>
      ))}
    </>
  );
}

export function Publications() {
  return (
    <Section
      id="publications"
      kicker="Publications"
      title="Selected publications"
      intro="Peer-reviewed work on lithium-ion cathodes and solid-state batteries, with sodium-ion research under review."
      tinted
    >
      <ol className="space-y-5">
        {publications.map((pub) => {
          const style = pubStyle[pub.type];
          return (
            <li
              key={pub.title}
              className="reveal group relative overflow-hidden rounded-2xl border border-border bg-surface p-6 pl-8 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-ink/5 md:p-7 md:pl-9"
            >
              <span className={`absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b ${style.bar}`} aria-hidden />
              <div className="flex gap-5">
                <span className="hidden size-12 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-accent transition group-hover:bg-accent group-hover:text-white sm:flex">
                  <style.icon className="size-5" aria-hidden />
                </span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-semibold text-accent">{pub.type}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        pub.status === "Published" ? "bg-emerald-100 text-emerald-800" : "bg-amber/20 text-accent-2"
                      }`}
                    >
                      {pub.status}
                    </span>
                    <span className="font-serif text-sm font-semibold text-muted">{pub.year}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-lg font-semibold leading-snug text-ink md:text-xl">{pub.title}</h3>
                  {pub.authors && (
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      <Authors authors={pub.authors} />
                    </p>
                  )}
                  <p className="mt-1 text-sm text-fg/85">
                    <em>{pub.venue}</em>
                    {pub.details ? `, ${pub.details}` : ""}
                  </p>
                  {pub.link && (
                    <a
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-accent/10 px-3 py-1.5 text-sm font-medium text-accent transition hover:bg-accent hover:text-white"
                    >
                      Find on Google Scholar <ExternalLink className="size-3.5" aria-hidden />
                    </a>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <a
        href={profile.links.scholar}
        target="_blank"
        rel="noopener noreferrer"
        className="reveal mt-8 inline-flex items-center gap-2 rounded-lg border border-accent/30 bg-surface px-4 py-2.5 text-sm font-semibold text-accent transition hover:border-accent hover:bg-accent hover:text-white"
      >
        <BookOpen className="size-4" aria-hidden /> Full list and citations on Google Scholar
      </a>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" kicker="Technical skills" title="Lab techniques & tools">
      <div className="grid gap-5 md:grid-cols-2">
        {skills.map((s, i) => {
          const Icon = skillIcons[s.group] ?? FlaskConical;
          return (
            <div
              key={s.group}
              className="reveal rounded-2xl border border-border bg-surface p-6 transition hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5 md:p-7"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex size-10 items-center justify-center rounded-xl ${
                    i % 2 === 0 ? "bg-accent text-white" : "bg-amber/20 text-accent-2"
                  }`}
                >
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="font-serif text-lg font-semibold text-ink">{s.group}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.items.map((it) => (
                  <li
                    key={it}
                    className="rounded-lg border border-border bg-surface-2/70 px-3 py-1.5 text-sm text-fg/85 transition hover:border-accent/50 hover:bg-accent/5"
                  >
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

export function Recognition() {
  return (
    <Section id="recognition" kicker="Activities & recognition" title="Workshops, awards & languages" tinted>
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="reveal rounded-2xl border border-border bg-surface p-6 md:p-7 lg:col-span-2">
          <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-ink">
            <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-white">
              <Mic className="size-4" aria-hidden />
            </span>
            Workshops & conferences
          </h3>
          <ul className="mt-5 space-y-3">
            {events.map((e) => (
              <li key={e.title} className="flex items-center gap-4 rounded-xl bg-surface-2/60 p-4 transition hover:bg-accent/5">
                <span className="rounded-lg bg-ink px-2.5 py-1 font-serif text-sm font-semibold text-amber-200">{e.year}</span>
                <span>
                  <span className="font-medium text-fg">{e.title}</span>
                  <span className="block text-sm text-muted">{e.place}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-5">
          <div className="reveal rounded-2xl bg-gradient-to-br from-amber/20 via-amber/10 to-surface p-6 ring-1 ring-amber/30 md:p-7">
            <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-ink">
              <span className="flex size-9 items-center justify-center rounded-lg bg-amber text-deep">
                <Award className="size-4" aria-hidden />
              </span>
              Awards & qualifications
            </h3>
            <ul className="mt-5 space-y-3">
              {awards.map((a) => (
                <li key={a.title} className="flex gap-3 text-sm">
                  <span className="w-10 shrink-0 font-serif font-semibold text-accent-2">{a.year}</span>
                  <span className="text-fg/85">{a.title}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal rounded-2xl border border-border bg-surface p-6 md:p-7">
            <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-ink">
              <span className="flex size-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Languages className="size-4" aria-hidden />
              </span>
              Languages
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {languages.map((l) => (
                <li key={l.name}>
                  <span className="font-medium text-fg">{l.name}</span>
                  <span className="text-muted"> — {l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
