import { GraduationCap } from "lucide-react";
import { EDUCATION } from "../../data/education";
import { SectionContainer } from "../common/SectionContainer";

export function EducationSection() {
  return (
    <SectionContainer
      id="education"
      title="Education"
      className="border-t border-line bg-surface/25"
      compact
    >
      <div className="grid gap-4 md:grid-cols-2">
        {EDUCATION.map((item) => (
          <div
            key={item.id}
            className="surface-card flex items-start gap-4 rounded-xl p-5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-elevated text-accent-strong">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-semibold text-ink">
                {item.degree} — {item.field}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-ink-secondary">
                {item.institution}
              </p>
              <p className="mt-1 text-xs text-ink-muted tabular-nums">
                {item.duration} · {item.location} · {item.grade}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}
