import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start px-5 pb-24 pt-40">
      <p className="text-sm font-semibold uppercase tracking-widest text-accent-2">404</p>
      <h1 className="mt-3 font-serif text-4xl font-semibold text-ink">Page not found</h1>
      <p className="mt-4 text-muted">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link href="/" className="mt-8 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white">
        Back home
      </Link>
    </div>
  );
}
