import { Award, BookOpen, ExternalLink, FlaskConical, GraduationCap, Languages, Mic } from "lucide-react";
import { about, awards, events, interests, languages, profile, skills, timeline } from "@/data/profile";
import { OWNER_AUTHOR, publications } from "@/lib/content";
import { Section, Tag } from "./Section";

export function About() {
  return (
    <Section id="about" kicker="About" title="Materials for the next generation of batteries">
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="reveal space-y-5 text-lg leading-relaxed text-muted">
          {about.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <aside className="reveal h-fit rounded-xl border border-border bg-surface p-6">
          <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-accent">
            <FlaskConical className="size-4" aria-hidden /> Current affiliation
          </h3>
          <p className="mt-4 font-serif text-lg font-semibold text-ink">{profile.lab}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">{profile.department}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            {profile.university}, {profile.location}
          </p>
          <div className="mt-5 border-t border-border pt-5">
            <p className="text-sm font-semibold text-fg">Research domain</p>
            <p className="mt-1 text-sm text-muted">Materials Chemistry & Electrochemical Energy Storage</p>
          </div>
        </aside>
      </div>
    </Section>
  );
}

export function Research() {
  return (
    <Section id="research" kicker="Research interests" title="What I work on" tinted>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {interests.map((it) => (
          <li
            key={it.title}
            className="reveal rounded-xl border border-border bg-surface p-5 transition hover:-translate-y-0.5 hover:border-accent/50"
          >
            <span className="mb-3 block h-1 w-8 rounded-full bg-accent-2/70" aria-hidden />
            <h3 className="font-semibold text-ink">{it.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">{it.detail}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" kicker="Education & research experience" title="Academic journey">
      <ol className="relative space-y-8 border-l-2 border-border pl-8">
        {timeline.map((item) => (
          <li key={item.title} className="reveal relative">
            <span className="absolute -left-[43px] top-1 flex size-6 items-center justify-center rounded-full border-2 border-accent bg-bg">
              <GraduationCap className="size-3 text-accent" aria-hidden />
            </span>
            <div className="rounded-xl border border-border bg-surface p-6">
              <p className="text-sm font-semibold text-accent-2">{item.period}</p>
              <h3 className="mt-1 font-serif text-xl font-semibold text-ink">{item.title}</h3>
              <p className="mt-1 font-medium text-fg/85">{item.org}</p>
              <p className="mt-0.5 text-sm text-muted">{item.place}</p>
              {item.description && <p className="mt-4 leading-relaxed text-fg/85">{item.description}</p>}
              {item.points && (
                <ul className="mt-4 space-y-2">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex gap-3 leading-relaxed text-muted">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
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
          {i < parts.length - 1 && <strong className="font-semibold text-ink underline decoration-accent-2/60 underline-offset-2">{OWNER_AUTHOR}</strong>}
        </span>
      ))}
    </>
  );
}

export function Publications() {
  return (
    <Section id="publications" kicker="Publications" title="Selected publications" tinted>
      <ol className="space-y-4">
        {publications.map((pub, i) => (
          <li key={pub.title} className="reveal flex gap-5 rounded-xl border border-border bg-surface p-6">
            <span className="hidden font-serif text-3xl font-semibold text-accent/30 sm:block">
              {String(publications.length - i).padStart(2, "0")}
            </span>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-semibold text-accent">{pub.type}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    pub.status === "Published" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-accent-2"
                  }`}
                >
                  {pub.status}
                </span>
                <span className="text-xs font-medium text-muted">{pub.year}</span>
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
                  className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
                >
                  Find on Google Scholar <ExternalLink className="size-3.5" aria-hidden />
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
      <a
        href={profile.links.scholar}
        target="_blank"
        rel="noopener noreferrer"
        className="reveal mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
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
        {skills.map((s) => (
          <div key={s.group} className="reveal rounded-xl border border-border bg-surface p-6">
            <h3 className="font-serif text-lg font-semibold text-ink">{s.group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.items.map((it) => (
                <li key={it} className="rounded-md border border-border bg-surface-2 px-2.5 py-1 text-sm text-fg/85">
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Recognition() {
  return (
    <Section id="recognition" kicker="Activities & recognition" title="Workshops, awards & languages" tinted>
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="reveal rounded-xl border border-border bg-surface p-6 lg:col-span-2">
          <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-ink">
            <Mic className="size-4 text-accent" aria-hidden /> Workshops & conferences
          </h3>
          <ul className="mt-4 divide-y divide-border">
            {events.map((e) => (
              <li key={e.title} className="flex gap-4 py-3">
                <span className="w-12 shrink-0 text-sm font-semibold text-accent-2">{e.year}</span>
                <span>
                  <span className="font-medium text-fg">{e.title}</span>
                  <span className="block text-sm text-muted">{e.place}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-5">
          <div className="reveal rounded-xl border border-border bg-surface p-6">
            <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-ink">
              <Award className="size-4 text-accent" aria-hidden /> Awards & qualifications
            </h3>
            <ul className="mt-4 space-y-3">
              {awards.map((a) => (
                <li key={a.title} className="flex gap-3 text-sm">
                  <span className="w-10 shrink-0 font-semibold text-accent-2">{a.year}</span>
                  <span className="text-fg/85">{a.title}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal rounded-xl border border-border bg-surface p-6">
            <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-ink">
              <Languages className="size-4 text-accent" aria-hidden /> Languages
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
