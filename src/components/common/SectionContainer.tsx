import type { ReactNode } from "react";
import { useReveal } from "../../hooks/useReveal";

interface SectionContainerProps {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  compact?: boolean;
}

export function SectionContainer({
  id,
  title,
  subtitle,
  children,
  className = "",
  compact = false,
}: SectionContainerProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id={id}
      ref={ref}
      aria-labelledby={`${id}-heading`}
      className={`reveal-section ${visible ? "reveal-visible" : "reveal-hidden"} ${
        compact ? "py-14 sm:py-16" : "py-20 sm:py-24"
      } ${className}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <h2
            id={`${id}-heading`}
            className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            {title}
          </h2>
          {subtitle ? (
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              {subtitle}
            </p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
