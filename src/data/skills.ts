export interface SkillCategory {
  id: string;
  title: string;
  badge?: string;
  icon:
    | "layout"
    | "users"
    | "server"
    | "layers"
    | "database"
    | "cloud"
    | "shield"
    | "sparkles";
  skills: string[];
}

export const CORE_SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    icon: "layout",
    skills: [
      "React.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Next.js",
      "AngularJS",
      "HTML5",
      "CSS3",
      "Redux Toolkit",
      "Zustand",
      "React Query",
      "React Context",
      "RxJS",
      "Tailwind CSS",
      "Material UI",
      "Chakra UI",
      "Storybook",
      "Design Systems",
      "Reusable Component Libraries",
      "SSR/ISR",
      "Web Accessibility (WCAG A/AA)",
    ],
  },
  {
    id: "leadership",
    title: "Technical Leadership",
    badge: "2+ yrs",
    icon: "users",
    skills: [
      "Technical Architecture",
      "Architectural Decision-Making",
      "Technical Design Reviews",
      "Engineering Best Practices",
      "Engineering Standards",
      "Mentoring & Coaching",
      "Code Reviews",
      "Cross-Functional Collaboration",
      "Technical Planning & Prioritization",
      "Production Root Cause Analysis",
      "Agile/Scrum",
      "Sprint Planning",
    ],
  },
  {
    id: "architecture",
    title: "Architecture & Performance",
    icon: "layers",
    skills: [
      "Frontend System Design",
      "Scalable Web Application Architecture",
      "Micro-Frontends",
      "Module Federation",
      "Monorepo",
      "Webpack",
      "Vite",
      "Core Web Vitals",
      "Lighthouse Optimization",
      "Bundle Optimization",
      "Code Splitting",
      "Lazy Loading",
      "Caching Strategies",
      "Rendering & Memory Profiling",
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    icon: "server",
    skills: [
      "Node.js",
      "Express.js",
      "Python",
      "FastAPI",
      "Java",
      "Spring Boot",
      ".NET (C#)",
      "RESTful API Design",
      "GraphQL",
      "WebSockets",
      "Backend-for-Frontend (BFF)",
      "API Aggregation",
      "Microservices Integration",
    ],
  },
  {
    id: "testing",
    title: "Testing & Quality",
    icon: "shield",
    skills: [
      "Test-Driven Development (TDD)",
      "Jest",
      "Vitest",
      "React Testing Library",
      "Playwright (E2E)",
      "Cypress",
      "Unit & Integration Testing",
      "Contract Testing",
    ],
  },
  {
    id: "database",
    title: "Database & Authentication",
    icon: "database",
    skills: [
      "PostgreSQL",
      "Supabase",
      "Firebase",
      "Firestore",
      "OAuth",
      "Authentication & Authorization",
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    icon: "cloud",
    skills: [
      "AWS",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Jenkins",
      "Harness",
      "CI/CD",
      "Git & GitLab",
      "Sentry",
      "Jira",
      "Railway",
      "Vercel",
    ],
  },
  {
    id: "ai-product",
    title: "Generative AI & Product",
    icon: "sparkles",
    skills: [
      "Claude Code",
      "Cursor",
      "GitHub Copilot",
      "LLM / AI API Integration",
      "Prompt Engineering",
      "AI-Assisted Test Generation",
      "Security Auditing",
      "SaaS Product Development",
      "Technical SEO",
    ],
  },
];

export const EXPLORING_TECHNOLOGIES: string[] = [
  "Vue.js",
  "Multi-step LLM Workflows",
  "Static Pre-rendering & Edge Caching",
];
