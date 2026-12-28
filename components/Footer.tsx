import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-8 text-sm text-muted sm:flex-row">
        <p>
          <span className="font-serif font-semibold text-ink">{profile.name}</span> · {profile.position}
        </p>
        <p>
          {profile.lab}, {profile.university}
        </p>
      </div>
    </footer>
  );
}
