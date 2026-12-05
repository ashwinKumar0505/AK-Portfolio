export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  domain: string;
  product: string;
  summary: string;
  logo?: string;
  impactTag?: string;
  contributions: string[];
  technologies: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "moniepoint",
    company: "Moniepoint Group",
    role: "Senior Frontend Engineer",
    duration: "July 2025 – November 2026",
    location: "Bengaluru, India",
    domain: "Fintech",
    product: "MonieDesk",
    impactTag: "~30% faster task execution",
    summary:
      "Contributed to the development and improvement of enterprise customer support applications used to manage payment-related issues and operational workflows.",
    contributions: [
      "Developed scalable and maintainable frontend applications for MonieDesk using React, TypeScript, and Tailwind CSS.",
      "Improved customer support workflows and operational user experience across high-volume support teams.",
      "Built reusable frontend components to improve UI consistency and team development efficiency.",
      "Contributed to workflow redesigns and frontend optimizations associated with ~30% faster task execution and operational efficiency.",
      "Proposed aggregated API approaches to reduce redundant client requests and improve dashboard data-fetching efficiency.",
      "Collaborated closely with backend engineers, designers, product managers, and operational stakeholders.",
      "Mentored junior engineers and actively participated in code reviews, architecture discussions, and engineering standards.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Frontend Architecture",
      "Micro-Frontends",
      "Zustand",
      "WebSockets",
      "AWS",
      "GitHub Actions",
      "Harness",
      "Jenkins",
      "Docker",
      "Jest",
      "Vitest",
      "Performance Optimization",
    ],
  },
  {
    id: "visa",
    company: "Visa Inc.",
    role: "Senior Software Engineer",
    duration: "June 2023 – July 2025",
    location: "Bengaluru, India",
    domain: "Digital Payments / Fintech",
    product: "Authorize.Net",
    logo: "/images/logos/visa.png",
    impactTag: "22% fewer regression defects",
    summary:
      "Modernized merchant and partner payment portal experiences within the Authorize.Net ecosystem, focusing on reliability, accessibility, and modular frontend delivery.",
    contributions: [
      "Contributed to modernizing legacy AngularJS modules into modern React and TypeScript applications, reducing regression defects by 22%.",
      "Developed and maintained merchant and partner portal experiences across three mission-critical micro-frontend applications.",
      "Contributed to route-based micro-frontend architecture and independent application deployments.",
      "Supported incremental migration from legacy applications using feature toggles to minimize customer disruption.",
      "Developed reusable components and shared UI capabilities while improving accessibility in alignment with WCAG A and AA guidelines.",
      "Worked on frontend performance, application reliability, and structured testing strategies that reduced post-release issues by 20%.",
      "Contributed to CI/CD workflows via GitHub and Jenkins, improving deployment stability (30% fewer rollback incidents) alongside containerized cloud infrastructure.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "AngularJS",
      "Java",
      "C# / .NET",
      "AWS",
      "Frontend Architecture",
      "Micro-Frontends",
      "React Redux & React Context",
      "WCAG A/AA",
      "Jest",
      "GitHub & Jenkins",
      "Docker",
    ],
  },
  {
    id: "teksystems-schneider",
    company: "TEKsystems — Schneider Electric",
    role: "Senior Software Engineer",
    duration: "July 2022 – June 2023",
    location: "Bengaluru, India",
    domain: "Enterprise Energy Management",
    product: "EcoStruxure Power Commission Software",
    summary:
      "Owned and scaled enterprise React and TypeScript frontend modules for Schneider Electric's energy management and commissioning software.",
    contributions: [
      "Developed enterprise frontend applications using React and TypeScript for the EcoStruxure platform.",
      "Designed reusable, scalable component architecture to streamline complex configuration interfaces.",
      "Led React UI performance improvements and architectural refactoring to resolve bottlenecks affecting enterprise users.",
      "Integrated backend APIs cleanly and built responsive interfaces in collaboration with global cross-functional teams.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "AngularJS",
      "C#",
      "Redux",
      "REST APIs",
      "SEO",
      "Testing Libraries",
      "Component Architecture",
      "Performance Tuning",
    ],
  },
  {
    id: "teksystems-tatacliq",
    company: "TEKsystems — Tata CLiQ",
    role: "Senior Software Engineer",
    duration: "December 2021 – July 2022",
    location: "Bengaluru, India",
    domain: "E-Commerce",
    product: "Tata CLiQ E-Commerce Platform",
    summary:
      "Engineered high-traffic e-commerce storefronts and Backend-for-Frontend services supporting core shopping journeys.",
    contributions: [
      "Developed critical e-commerce user flows including Product Detail Pages (PDP), Product Listing Pages (PLP), and user profile experiences.",
      "Contributed to micro-frontend architecture and reusable component libraries for consistent storefront UX.",
      "Built Backend-for-Frontend (BFF) services using Node.js for API aggregation and payload transformation.",
      "Improved frontend maintainability, scalability, and performance across core customer-facing pages.",
    ],
    technologies: [
      "React",
      "JavaScript",
      "Java",
      "Node.js (BFF)",
      "RxJS",
      "Micro-Frontends",
      "REST APIs",
      "SEO",
      "WCAG Accessibility",
      "E-Commerce UX",
    ],
  },
  {
    id: "codebrahma",
    company: "Codebrahma",
    role: "Software Developer & Software Engineering Intern",
    duration: "August 2019 – November 2021",
    location: "Bengaluru, India",
    domain: "Cloud & Web Engineering",
    product: "Enterprise Client Apps, AccuKnox & Composer",
    summary:
      "Progressed from Software Engineering Intern to Software Developer, delivering full-stack and React web applications for cloud-native and SaaS clients.",
    contributions: [
      "Started as a Software Engineering Intern and transitioned to Software Developer delivering production web applications across multiple client engagements.",
      "Built React and JavaScript interfaces, reusable UI component libraries, and responsive layouts.",
      "Worked on AccuKnox, a cloud-native security platform, focusing on UI scalability, reliability, and REST API integrations.",
      "Contributed to Composer, Codebrahma's open-source React-based website builder.",
      "Handled testing, debugging, and collaborative delivery alongside product and engineering teams with exposure to AWS deployments.",
    ],
    technologies: [
      "React",
      "JavaScript",
      "TypeScript",
      "REST APIs",
      "Material UI",
      "Chakra UI",
      "AWS",
    ],
  },
];
