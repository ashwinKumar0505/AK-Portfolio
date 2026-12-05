import {
  Cloud,
  Database,
  Layers,
  Layout,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  CORE_SKILL_CATEGORIES,
  EXPLORING_TECHNOLOGIES,
  type SkillCategory,
} from "../../data/skills";
import { SectionContainer } from "../common/SectionContainer";
import { TechTag } from "../common/TechTag";

const ICON_MAP: Record<SkillCategory["icon"], typeof Layout> = {
  layout: Layout,
  server: Server,
  layers: Layers,
  database: Database,
  cloud: Cloud,
  shield: ShieldCheck,
  sparkles: Sparkles,
};

export function SkillsSection() {
  return (
    <SectionContainer
      id="skills"
      title="Technical Expertise"
      subtitle="Core production technologies used across enterprise platforms and independent products, separated cleanly from technologies I am actively expanding."
      className="border-t border-line bg-surface/25"
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {CORE_SKILL_CATEGORIES.map((category, index) => {
          const Icon = ICON_MAP[category.icon];
          const isWide = index === 0 || index === 2;

          return (
            <div
              key={category.id}
              className={`surface-card min-w-0 rounded-2xl p-5 sm:p-6 ${
                isWide ? "lg:col-span-2" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface-elevated text-accent-strong">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-base font-semibold text-ink">
                  {category.title}
                </h3>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <TechTag key={skill} label={skill} />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="surface-card mt-6 rounded-2xl p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-semibold text-ink">
              Currently Exploring &amp; Expanding
            </h3>
            <p className="mt-1 text-sm text-ink-muted">
              Secondary ecosystem exposure and technologies I am continuing to deepen beyond my primary specialization.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {EXPLORING_TECHNOLOGIES.map((tech) => (
              <TechTag key={tech} label={tech} subtle />
            ))}
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
