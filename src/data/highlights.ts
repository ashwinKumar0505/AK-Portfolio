export interface EngineeringHighlight {
  id: string;
  title: string;
  description: string;
  evidence: string;
  icon: "blocks" | "refresh" | "git-fork" | "gauge" | "cpu" | "rocket";
}

export const ENGINEERING_HIGHLIGHTS: EngineeringHighlight[] = [
  {
    id: "scalable-architecture",
    title: "Scalable Frontend Architecture",
    description:
      "Designing typed, modular React and TypeScript applications with clear state boundaries, reusable component primitives, and long-term maintainability across multi-team codebases.",
    evidence: "MonieDesk, Authorize.Net & EcoStruxure",
    icon: "blocks",
  },
  {
    id: "legacy-modernization",
    title: "Legacy Application Modernization",
    description:
      "Migrating legacy AngularJS and tightly coupled UI modules to modern React architectures incrementally using feature toggles, structured tests, and zero-downtime rollouts.",
    evidence: "Visa Authorize.Net & MonieDesk rebuild",
    icon: "refresh",
  },
  {
    id: "micro-frontends",
    title: "Micro-Frontend Architecture",
    description:
      "Structuring route-based micro-frontend applications with independent CI/CD pipelines and shared UI conventions so product teams ship safely without coupling release cycles.",
    evidence: "Visa Inc., Moniepoint & Tata CLiQ",
    icon: "git-fork",
  },
  {
    id: "performance-accessibility",
    title: "Web Performance & Accessibility",
    description:
      "Improving Core Web Vitals, code splitting, API aggregation, and WCAG A/AA keyboard and contrast compliance for high-volume operational and merchant portals.",
    evidence: "WCAG AA compliance & dashboard speedups",
    icon: "gauge",
  },
  {
    id: "ai-product-development",
    title: "AI-Powered Product Development",
    description:
      "Integrating multimodal LLMs into practical developer and analytical workflows—from screenshot-to-code generation with sandboxed previews to AI-assisted stock screening.",
    evidence: "Snapcode, Tradedia & Visa Hackathon",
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
