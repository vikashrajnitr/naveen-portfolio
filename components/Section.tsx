export function Section({
  id,
  kicker,
  title,
  children,
  tinted = false,
}: {
  id: string;
  kicker: string;
  title: string;
  children: React.ReactNode;
  tinted?: boolean;
}) {
  return (
    <section id={id} className={tinted ? "border-y border-border bg-surface-2/60" : ""}>
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-24">
        <div className="reveal mb-10 md:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{kicker}</p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink md:text-4xl">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-medium text-muted">
      {children}
    </span>
  );
}
