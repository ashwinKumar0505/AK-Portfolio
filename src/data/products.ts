export interface ProductCaseStudy {
  problem: string;
  capabilitiesSummary: string;
  roleAndResponsibilities: string[];
  architectureDecisions: string[];
  engineeringChallenges: string[];
  deploymentAndMaintenance: string;
}

export interface ProductItem {
  slug: "snapcode" | "tradedia" | "jobdia";
  name: string;
  website: string;
  displayUrl: string;
  category: string;
  headline: string;
  description: string;
  ctaLabel: string;
  logo: string;
  screenshot: string;
  screenshotAlt: string;
  accentHex: string;
  capabilities: string[];
  technologies: string[];
  disclaimer?: string;
  caseStudy: ProductCaseStudy;
}

export const PRODUCTS: ProductItem[] = [
  {
    slug: "snapcode",
    name: "Snapcode",
    website: "https://www.thesnapcode.com/",
    displayUrl: "thesnapcode.com",
    category: "AI / Developer Tools / SaaS",
    headline: "Turn UI Screenshots into Working Code",
    description:
      "AI platform that converts UI screenshots into editable React, Tailwind, HTML, and Vue code with instant live previews.",
    ctaLabel: "Visit Snapcode",
    logo: "/images/logos/snapcode.svg",
    screenshot: "/images/products/snapcode.webp",
    screenshotAlt:
      "Snapcode web application showing AI screenshot-to-code generation workspace with live UI preview",
    accentHex: "#3B82F6",
    capabilities: [
      "Screenshot-to-code AI generation",
      "Editable code & live preview",
      "Free dev tools & UI templates",
      "Auth, credits & SaaS plans",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Python",
      "AI / LLM APIs",
      "SaaS Payments",
    ],
    caseStudy: {
      problem:
        "Converting visual UI designs and screenshots into responsive frontend code takes repetitive boilerplate effort before engineers can focus on product logic.",
      capabilitiesSummary:
        "Snapcode turns screenshots into editable React, Tailwind CSS, HTML, Vue, Bootstrap, or Ionic code inside a live preview workspace, alongside free developer tools and templates.",
      roleAndResponsibilities: [
        "Sole product architect and developer covering UX, frontend workspace, AI integration, auth, and releases.",
        "Built the split editor with sandboxed live preview, iterative AI refinement, and code export.",
        "Implemented starter credits, subscription workflows, UI templates, and free developer utilities.",
      ],
      architectureDecisions: [
        "Built the frontend with React, TypeScript, Vite, and Tailwind CSS backed by Python APIs for AI orchestration.",
        "Isolated generated markup inside sandboxed previews for safe real-time rendering.",
        "Structured framework-specific prompt pipelines for consistent layout and styling output.",
      ],
      engineeringChallenges: [
        "Keeping live previews stable while users iteratively edit and refine AI-generated code.",
        "Balancing multimodal LLM latency and token cost with responsive UX feedback.",
        "Preventing untrusted generated markup from affecting the host workspace.",
      ],
      deploymentAndMaintenance:
        "Maintained in production with ongoing updates to prompt accuracy, UI templates, developer tools, and technical SEO.",
    },
  },
  {
    slug: "tradedia",
    name: "Tradedia",
    website: "https://tradedia.in/",
    displayUrl: "tradedia.in",
    category: "Fintech / Stock Market Education / AI",
    headline: "Learn and Practise Stock Market Trading",
    description:
      "Stock market learning platform for risk-free virtual paper trading, AI-assisted NSE stock screening, and interactive chart pattern practice.",
    ctaLabel: "Visit Tradedia",
    logo: "/images/logos/tradedia.png",
    screenshot: "/images/products/tradedia.webp",
    screenshotAlt:
      "Tradedia platform showcasing virtual paper trading simulator, AI stock screener, and chart pattern learning modules",
    accentHex: "#10B981",
    disclaimer:
      "Educational simulation only — no investment advice or real-money brokerage.",
    capabilities: [
      "Virtual money paper trading",
      "AI intraday & swing screeners",
      "Chart patterns & quizzes",
      "Guess the Chart challenges",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Python",
      "FastAPI",
      "Node.js",
      "Firebase",
      "Docker",
      "Railway",
    ],
    caseStudy: {
      problem:
        "Learners exploring Indian equities lack a single risk-free environment to practise order flows, technical screening, and chart recognition without risking real capital.",
      capabilitiesSummary:
        "Tradedia combines simulated virtual-money trading, AI-powered NSE stock screeners, chart pattern guides, quizzes, and Guess the Chart challenges.",
      roleAndResponsibilities: [
        "Built the full product across React/TypeScript frontend, Python/Node.js APIs, auth, and cloud deployment.",
        "Engineered stock data processing, technical screening logic, and simulated portfolio tracking.",
        "Added interactive educational modules, quizzes, and SEO-focused learning pages.",
      ],
      architectureDecisions: [
        "Paired a React, TypeScript, and Vite frontend with Python FastAPI services for technical screening.",
        "Used Node.js and Firebase authentication for user sessions and virtual portfolio workflows.",
        "Containerized services with Docker and deployed on Railway for repeatable releases.",
      ],
      engineeringChallenges: [
        "Processing Indian market datasets efficiently for multi-criteria intraday and swing screeners.",
        "Modeling clear virtual execution and P&L tracking strictly as an educational simulator.",
        "Keeping chart-heavy screens smooth across desktop and mobile devices.",
      ],
      deploymentAndMaintenance:
        "Running in production on Railway with Dockerized services, scheduled data updates, and clear educational disclaimers.",
    },
  },
  {
    slug: "jobdia",
    name: "Jobdia",
    website: "https://jobdia.in/",
    displayUrl: "jobdia.in",
    category: "Job Discovery / Search Platform / SaaS",
    headline: "Discover Job Opportunities Across India",
    description:
      "India-focused job aggregator that collects, deduplicates, and unifies tech and teaching openings from multiple hiring sources into one search.",
    ctaLabel: "Visit Jobdia",
    logo: "/images/logos/jobdia.webp",
    screenshot: "/images/products/jobdia.webp",
    screenshotAlt:
      "Jobdia India job discovery platform featuring unified search, location filters, and direct application listings",
    accentHex: "#EA580C",
    capabilities: [
      "Multi-source job aggregation",
      "Unified search & filtering",
      "Automated deduplication",
      "India tech & teaching roles",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "Firebase",
      "Railway",
    ],
    caseStudy: {
      problem:
        "Job seekers in India waste hours checking scattered portals and company career pages filled with duplicate or expired listings.",
      capabilitiesSummary:
        "Jobdia aggregates active India job listings from multiple sources into a clean, deduplicated search experience with direct employer apply links and user accounts.",
      roleAndResponsibilities: [
        "Designed and built the ingestion pipelines, PostgreSQL schema, FastAPI search endpoints, and React UI.",
        "Implemented deduplication, role/location filtering, response caching, and Firebase auth.",
        "Managed Railway deployments, search tuning, and listing freshness.",
      ],
      architectureDecisions: [
        "Used Python and FastAPI with PostgreSQL on Supabase for structured indexing and fast filtering.",
        "Built a lightweight React, TypeScript, and Vite client optimized for instant filter transitions.",
        "Integrated Firebase authentication and deployed backend services on Railway.",
      ],
      engineeringChallenges: [
        "Normalizing inconsistent titles, salaries, and location strings across heterogeneous job sources.",
        "Deduplicating near-identical listings without dropping legitimate openings.",
        "Keeping filtered search queries fast via indexing and caching as volume scales.",
      ],
      deploymentAndMaintenance:
        "Operated on Railway and Supabase PostgreSQL with automated ingestion pipelines to keep India listings current.",
    },
  },
];

export function getProductBySlug(slug: string | undefined): ProductItem | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}
