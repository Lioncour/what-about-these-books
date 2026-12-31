"use client";

import type { SectionProps } from "@/components/settings/types";

/** Every book in scope for an open question, or the closest few first. */
export default function HowMuchIReadSection({ settings, update }: SectionProps) {
  const readAll = settings.readAllBooks !== false;
  const option = (active: boolean) =>
    `rounded-xl border px-4 py-3 text-left transition-colors ${
      active ? "border-primary bg-primary/10 text-foreground" : "border-border hover:bg-surface-hover"
    }`;
  return (
    <section className="rounded-[1.75rem] border border-border/50 bg-surface p-9">
      <h2 className="font-display text-base font-semibold">How much I read</h2>
      <p className="mt-1 text-sm text-muted">
        For a question that names no book. Exact counts and quote lookups always cover every book,
        and a book you name or pick is always the one that is read.
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          aria-pressed={readAll}
          onClick={() => update((p) => ({ ...p, readAllBooks: true }))}
          className={option(readAll)}
        >
          <p className="text-sm font-medium">Every book</p>
          <p className="mt-0.5 text-xs text-muted">
            One reader per book, then one answer. Thorough; slower and costs more the larger the
            library.
          </p>
        </button>
        <button
          type="button"
          aria-pressed={!readAll}
          onClick={() => update((p) => ({ ...p, readAllBooks: false }))}
          className={option(!readAll)}
        >
          <p className="text-sm font-medium">Closest books first</p>
          <p className="mt-0.5 text-xs text-muted">
            The three closest books, with “Check the other books” under the answer. Fast and
            cheap.
          </p>
        </button>
      </div>
    </section>
  );
}
