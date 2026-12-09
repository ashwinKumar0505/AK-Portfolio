import { Award, Code2 } from "lucide-react";
import { ABOUT_PARAGRAPHS, RECOGNITION } from "../../data/profile";
import { SectionContainer } from "../common/SectionContainer";

const FOCUS_AREAS = [
  "Technical Leadership, Mentoring & Engineering Standards",
  "Frontend System Design & Micro-Frontends",
  "Web Performance, Security & WCAG Accessibility",
  "AI-Powered Web Applications & 0 → 1 Product Building",
] as const;

export function AboutSection() {
  return (
    <SectionContainer
      id="about"
      title="About Me"
      subtitle="Hands-on technical leadership at enterprise scale paired with independent product ownership."
      className="border-t border-line"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 space-y-4 lg:col-span-7">
          {ABOUT_PARAGRAPHS.map((paragraph) => (
            <p
              key={paragraph}
              className="max-w-[64ch] text-base leading-relaxed text-ink-secondary"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="min-w-0 space-y-5 lg:col-span-5">
          <div className="surface-card rounded-2xl p-6">
            <div className="flex items-center gap-2.5 text-ink">
              <Code2 className="h-5 w-5 text-accent-strong" aria-hidden="true" />
              <h3 className="text-base font-semibold">Core Focus Areas</h3>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              {FOCUS_AREAS.map((area) => (
                <li key={area} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-strong"
                  />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-card rounded-2xl p-6">
            <div className="flex items-center gap-2.5 text-ink">
              <Award className="h-5 w-5 text-accent-strong" aria-hidden="true" />
              <h3 className="text-base font-semibold">Verified Recognition</h3>
            </div>
            <div className="mt-4 space-y-4">
              {RECOGNITION.map((item) => (
                <div key={item.title} className="border-l-2 border-accent/60 pl-3.5">
                  <p className="text-sm font-semibold text-ink">{item.title}</p>
                  <p className="text-xs font-medium text-accent-strong">
                    {item.context}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
