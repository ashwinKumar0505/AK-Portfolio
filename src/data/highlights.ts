export interface EngineeringHighlight {
  id: string;
  title: string;
  description: string;
  evidence: string;
  icon: "users" | "blocks" | "git-fork" | "gauge" | "cpu" | "rocket";
}

export const ENGINEERING_HIGHLIGHTS: EngineeringHighlight[] = [
  {
    id: "technical-leadership",
    title: "Technical Leadership & Team Enablement",
    description:
      "2+ years leading and mentoring frontend teams of 4–5 engineers—driving architectural trade-offs, technical design and code reviews, engineering standards, sprint planning, and production root cause analysis.",
    evidence: "Moniepoint (5 engineers) & Visa Inc. (4 engineers)",
    icon: "users",
  },
  {
    id: "scalable-architecture",
    title: "Scalable Frontend Architecture",
    description:
      "Designing typed, modular React and TypeScript systems with clear state boundaries, reusable design systems, Storybook documentation, and long-term maintainability across multi-team codebases.",
    evidence: "MonieDesk, Authorize.Net & EcoStruxure",
    icon: "blocks",
  },
  {
    id: "modernization-micro-frontends",
    title: "Modernization & Micro-Frontends",
    description:
      "Driving incremental AngularJS-to-React migrations and Module Federation micro-frontend architectures with feature toggles, independent CI/CD pipelines, and zero-downtime rollouts.",
    evidence: "Visa Authorize.Net, Moniepoint & Tata CLiQ",
    icon: "git-fork",
  },
  {
    id: "performance-quality-accessibility",
    title: "Performance, Quality & Accessibility",
    description:
      "Enforcing TDD, Playwright E2E coverage, aggregated APIs, bundle optimization, and WCAG A/AA compliance—raising Lighthouse scores from 68 to 90+ while reducing regressions and rollbacks.",
    evidence: "90+ Lighthouse, 30% fewer rollbacks & WCAG AA",
    icon: "gauge",
  },
  {
    id: "ai-product-development",
    title: "AI-Powered Products & Workflows",
    description:
      "Integrating multimodal LLMs into production SaaS platforms and applying AI-assisted development workflows with strict security auditing and code review standards.",
    evidence: "Snapcode, Tradedia, Moniepoint & Visa Hackathon",
    icon: "cpu",
  },
  {
    id: "end-to-end-engineering",
    title: "End-to-End Product Engineering",
    description:
      "Owning the full lifecycle of independent SaaS and web platforms: UX design, frontend architecture, Python/Node.js APIs, PostgreSQL schemas, auth, technical SEO, and cloud ops.",
    evidence: "Snapcode, Tradedia & Jobdia",
    icon: "rocket",
  },
];
