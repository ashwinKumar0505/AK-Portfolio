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
    summary:
      "Hands-on technical lead for MonieDesk, a live enterprise fintech operations platform serving 8,000+ support and business users—driving frontend architecture, engineering standards, and cross-functional delivery.",
    contributions: [
      "Provided technical leadership and mentored a team of 5 frontend engineers on MonieDesk, driving architectural decisions, code reviews, and hands-on sprint delivery.",
      "Drove technical design discussions, evaluated architectural trade-offs, and translated complex business requirements into scalable engineering solutions.",
      "Collaborated with product managers and cross-functional engineering teams on technical planning, prioritization, and delivery across core operational workflows.",
      "Architected scalable frontend modules and micro-frontend boundaries using React, TypeScript, Tailwind CSS, Zustand, Redux Toolkit, React Query, and WebSockets for real-time operational updates.",
      "Partnered with backend service teams to define API specifications and aggregated REST endpoints that eliminated redundant client requests—improving operational efficiency by 30%, cutting page load times by 35%, and raising Lighthouse scores from 68 to 90+.",
      "Configured Dockerized builds and CI/CD pipelines across GitHub Actions, Jenkins, Harness, and AWS, reducing production deployment failures by 25%.",
    ],
    technologies: [
      "Technical Leadership",
      "Mentoring & Coaching",
      "Technical Design Reviews",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Frontend Architecture",
      "Micro-Frontends",
      "Zustand",
      "Redux Toolkit",
      "React Query",
      "WebSockets",
      "Storybook",
      "Playwright",
      "Jest & Vitest",
      "AWS",
      "GitHub Actions",
      "Harness",
      "Jenkins",
      "Docker",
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
    summary:
      "Hands-on technical lead driving frontend architecture, AngularJS-to-React modernization, and PCI-DSS compliant delivery across three mission-critical micro-frontend applications in the Authorize.Net payment ecosystem.",
    contributions: [
      "Led frontend architecture, technical guidance, and sprint delivery for a team of 4 frontend engineers across Authorize.Net merchant and partner portals under strict PCI-DSS security standards.",
      "Drove the technical modernization strategy for migrating legacy AngularJS applications to modular React and TypeScript, enabling incremental releases with feature toggles while maintaining business continuity and reducing regression defects by 22%.",
      "Collaborated with engineering stakeholders across frontend and backend (Java, .NET) teams to define shared architectural standards, reliable payment API contracts, and secure integration patterns.",
      "Integrated micro-frontends via Module Federation and built accessible (WCAG A/AA) shared components documented in Storybook for independent team deployments.",
      "Led production issue investigations, root cause analysis, and critical hotfix delivery for high-availability payment applications while strengthening Jest, React Testing Library, and Playwright E2E coverage to cut post-release issues by 20%.",
      "Automated CI/CD deployment pipelines across GitHub Actions, Jenkins, Docker, and AWS, reducing rollback incidents by 30%.",
    ],
    technologies: [
      "Technical Leadership",
      "Architectural Standards",
      "Modernization Strategy",
      "React",
      "TypeScript",
      "AngularJS",
      "Module Federation",
      "Micro-Frontends",
      "Storybook",
      "React Redux & Context",
      "PCI-DSS Security",
      "WCAG A/AA",
      "Playwright",
      "Jest",
      "Java",
      "C# / .NET",
      "AWS",
      "GitHub Actions & Jenkins",
      "Docker",
    ],
  },
  {
    id: "teksystems",
    company: "TEKsystems",
    role: "Senior Software Engineer",
    duration: "December 2021 – June 2023",
    location: "Bengaluru, India",
    domain: "Enterprise Energy & E-Commerce",
    product: "Clients: Schneider Electric & Tata CLiQ",
    summary:
      "Delivered enterprise frontend architectures, high-traffic e-commerce storefronts, and Node.js Backend-for-Frontend services across two client engagements—Schneider Electric and Tata CLiQ.",
    contributions: [
      "Schneider Electric — EcoStruxure Power Commission Software (Jul 2022 – Jun 2023): Owned enterprise frontend architecture using React, TypeScript, and AngularJS integrated with C# backend APIs.",
      "Schneider Electric: Resolved complex React rendering bottlenecks through profiling and Webpack bundle analysis, improved SEO, and standardized automated testing libraries across global engineering teams.",
      "Tata CLiQ — E-Commerce Platform (Dec 2021 – Jul 2022): Engineered high-traffic Product Detail Page (PDP), Product Listing Page (PLP), and user profile flows using React, RxJS, and reusable micro-frontend components.",
      "Tata CLiQ: Built Node.js Backend-for-Frontend (BFF) services integrated with Java APIs for API aggregation and payload transformation, optimizing Technical SEO, Core Web Vitals, and WCAG accessibility.",
      "Designed scalable, reusable component libraries and responsive interfaces in collaboration with cross-functional global product and backend engineering teams across both client engagements.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "JavaScript",
      "AngularJS",
      "Redux",
      "RxJS",
      "Node.js (BFF)",
      "Java",
      "C#",
      "Micro-Frontends",
      "Webpack",
      "REST APIs",
      "Core Web Vitals",
      "Technical SEO",
      "WCAG Accessibility",
      "Testing Libraries",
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
