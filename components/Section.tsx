export function Section({
  id,
  kicker,
  title,
  intro,
  children,
  tinted = false,
}: {
  id: string;
  kicker: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
  tinted?: boolean;
}) {
  return (
    <section id={id} className={tinted ? "relative border-y border-border bg-surface-2/70" : "relative"}>
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="reveal mb-10 max-w-2xl md:mb-14">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            <span className="h-px w-8 bg-gradient-to-r from-accent to-amber" aria-hidden />
            {kicker}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ink md:text-5xl">{title}</h2>
          {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-accent/20 bg-accent/5 px-2.5 py-0.5 text-xs font-medium text-accent">
      {children}
    </span>
  );
}
