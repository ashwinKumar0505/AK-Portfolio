import { PROFESSIONAL_HIGHLIGHTS } from "../../data/profile";

export function HighlightsSection() {
  return (
    <section
      aria-label="Professional highlights"
      className="border-b border-line bg-surface/40 py-10 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROFESSIONAL_HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="surface-card rounded-xl p-5"
            >
              <p className="text-3xl font-bold tracking-tight text-accent-strong tabular-nums">
                {item.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-ink">
                {item.label}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
