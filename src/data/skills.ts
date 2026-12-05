export interface SkillCategory {
  id: string;
  title: string;
  icon:
    | "layout"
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
      "JavaScript",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Redux",
      "Redux Saga",
      "Zustand",
      "RxJS",
      "React Router",
      "Material UI",
      "Chakra UI",
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    icon: "server",
    skills: [
      "Node.js",
      "Express.js",
      "Java",
      "Spring Boot",
      ".NET (C#)",
      "Python",
      "FastAPI",
      "REST APIs",
      "WebSockets",
      "Backend-for-Frontend",
      "API integration",
    ],
  },
  {
    id: "architecture",
    title: "Architecture & Performance",
    icon: "layers",
    skills: [
      "Micro-frontends",
      "Component-driven architecture",
      "Design systems",
      "Code splitting",
      "Lazy loading",
      "Client-side rendering",
      "Server-side rendering",
      "Caching strategies",
      "Webpack",
      "Vite",
      "Performance optimization",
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
      "Authentication & authorization",
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    icon: "cloud",
    skills: [
      "Docker",
      "Kubernetes",
      "AWS fundamentals",
      "Railway",
      "Vercel",
      "Render",
      "GitHub Actions",
      "Harness",
      "Jenkins",
      "CI/CD",
    ],
  },
  {
    id: "testing",
    title: "Testing & Quality",
    icon: "shield",
    skills: [
      "Jest",
      "Vitest",
      "React Testing Library",
      "Cypress",
      "Puppeteer",
      "Web accessibility",
      "WCAG guidelines",
      "Code reviews",
    ],
  },
  {
    id: "ai-product",
    title: "AI & Product Engineering",
    icon: "sparkles",
    skills: [
      "AI API integration",
      "AI-powered code generation",
      "SaaS application development",
      "Payment gateway integration",
      "Product analytics",
      "Technical SEO",
      "Data ingestion",
    ],
  },
];

export const EXPLORING_TECHNOLOGIES: string[] = [
  "Vue.js",
  "Multi-step LLM Workflows",
  "Static Pre-rendering & Edge Caching",
];
