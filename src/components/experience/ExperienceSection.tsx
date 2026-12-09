import { EXPERIENCES } from "../../data/experience";
import { SectionContainer } from "../common/SectionContainer";
import { ExperienceCard } from "./ExperienceCard";

export function ExperienceSection() {
  return (
    <SectionContainer
      id="experience"
      title="Professional Experience"
      subtitle="7+ years engineering high-reliability web systems—including 2+ years of hands-on technical leadership across fintech, payments, e-commerce, and enterprise software."
      className="border-t border-line bg-surface/25"
    >
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute bottom-6 left-[7px] top-6 w-px bg-line-strong"
        />
        <div className="space-y-6">
          {EXPERIENCES.map((experience, index) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              defaultExpanded={index < 2}
            />
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
