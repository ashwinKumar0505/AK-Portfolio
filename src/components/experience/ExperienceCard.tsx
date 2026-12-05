import { useState } from "react";
import { Building2, ChevronDown, ChevronUp } from "lucide-react";
import type { ExperienceItem } from "../../data/experience";
import { TechTag } from "../common/TechTag";

interface ExperienceCardProps {
  experience: ExperienceItem;
  defaultExpanded?: boolean;
}

const PREVIEW_COUNT = 3;

export function ExperienceCard({
  experience,
  defaultExpanded = false,
}: ExperienceCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const hasMore = experience.contributions.length > PREVIEW_COUNT;
  const visibleContributions = expanded
    ? experience.contributions
    : experience.contributions.slice(0, PREVIEW_COUNT);

  return (
    <article className="relative pl-6 sm:pl-10">
      <span
        aria-hidden="true"
        className="absolute left-0 top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-canvas"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-accent-strong" />
      </span>

      <div className="surface-card min-w-0 rounded-2xl p-4 sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-elevated p-2 sm:h-11 sm:w-11">
              {experience.logo ? (
                <img
                  src={experience.logo}
                  alt={`${experience.company} logo`}
                  width={32}
                  height={32}
                  loading="lazy"
                  className="h-7 w-7 object-contain"
                />
              ) : (
                <Building2
                  className="h-5 w-5 text-accent-strong"
                  aria-hidden="true"
                />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
                {experience.role}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-accent-strong">
                {experience.company}
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                {experience.product} · {experience.domain} · {experience.location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
            <span className="text-sm font-medium text-ink-secondary tabular-nums">
              {experience.duration}
            </span>
            {experience.impactTag ? (
              <span className="text-xs font-medium text-[color:var(--status-positive)]">
                {experience.impactTag}
              </span>
            ) : null}
          </div>
        </div>

        <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-ink-secondary">
          {experience.summary}
        </p>

        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-muted">
          {visibleContributions.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {hasMore ? (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-strong transition-colors duration-150 hover:underline"
          >
            {expanded ? (
              <>
                <span>Show fewer details</span>
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              </>
            ) : (
              <>
                <span>
                  Show {experience.contributions.length - PREVIEW_COUNT} more
                  contributions
                </span>
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        ) : null}

        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4">
          {experience.technologies.map((tech) => (
            <TechTag key={tech} label={tech} />
          ))}
        </div>
      </div>
    </article>
  );
}
