"use client";

import { useState } from "react";
import { Check, Quote } from "lucide-react";

// Copies a plain-text reference to the clipboard.
export function CiteButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Older browsers / insecure origins: fall back to a prompt the user can copy from.
      window.prompt("Copy this reference:", text);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      title={text}
      className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 text-sm font-medium text-fg/80 transition hover:border-accent hover:text-accent"
    >
      {copied ? <Check className="size-3.5 text-emerald-600" aria-hidden /> : <Quote className="size-3.5" aria-hidden />}
      <span aria-live="polite">{copied ? "Copied!" : "Cite"}</span>
    </button>
  );
}
