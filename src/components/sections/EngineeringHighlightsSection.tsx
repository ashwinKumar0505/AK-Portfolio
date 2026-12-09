import { Blocks, Cpu, Gauge, GitFork, Rocket, Users } from "lucide-react";
import {
  ENGINEERING_HIGHLIGHTS,
  type EngineeringHighlight,
} from "../../data/highlights";
import { SectionContainer } from "../common/SectionContainer";

const HIGHLIGHT_ICONS: Record<EngineeringHighlight["icon"], typeof Blocks> = {
  users: Users,
  blocks: Blocks,
  "git-fork": GitFork,
  gauge: Gauge,
  cpu: Cpu,
  rocket: Rocket,
};

export function EngineeringHighlightsSection() {
  return (
    <SectionContainer
      id="engineering"
      title="Leadership & Engineering Beyond the UI"
      subtitle="Hands-on technical leadership, architectural discipline, and full-lifecycle product ownership developed across enterprise teams and independent launches."
      className="border-t border-line"
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {ENGINEERING_HIGHLIGHTS.map((item) => {
          const Icon = HIGHLIGHT_ICONS[item.icon];
          return (
            <article
              key={item.id}
              className="surface-card surface-card-interactive flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface-elevated text-accent-strong">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
              <p className="mt-5 border-t border-line pt-3.5 text-xs font-medium text-accent-strong">
                Applied in: {item.evidence}
              </p>
            </article>
          );
        })}
      </div>
    </SectionContainer>
  );
}
