export interface HighlightMetric {
  value: string;
  label: string;
  detail: string;
}

export interface RecognitionItem {
  title: string;
  context: string;
  description: string;
}

export const SITE_URL = "https://jjashwinkumar.vercel.app";

export const PROFILE = {
  name: "Ashwin Kumar",
  shortName: "AK",
  role: "Senior Frontend Engineer & Product Builder",
  headline:
    "Architecting scalable, high-performance web applications, driving frontend engineering excellence, and building AI-powered digital solutions.",
  intro:
    "Senior Software Engineer with 7+ years of experience, including 2+ years of technical leadership across fintech, payments, e-commerce, and enterprise platforms. I drive architectural decisions, mentor engineering teams, establish engineering standards, and ship scalable React and TypeScript applications—alongside 3 live independent full-stack SaaS products.",
  location: "Bengaluru, India",
  availability: "Open to new opportunities",
  email: "ashwin.gps@gmail.com",
  phone: "+91 9894616092",
  phoneHref: "tel:+919894616092",
  resumePath: "/Ashwin_Kumar_Resume.pdf",
  portraitWebp: "/images/profile.webp",
  portraitFallback: "/images/profile.jpg",
  socials: {
    linkedin: "https://www.linkedin.com/in/ashwin-kumar-bb53ba187/",
    github: "https://github.com/ashwinKumar0505",
    medium: "https://medium.com/@ashwinKumar0505",
  },
} as const;

export const PROFESSIONAL_HIGHLIGHTS: HighlightMetric[] = [
  {
    value: "7+",
    label: "Years of Software Engineering",
    detail: "Enterprise web platforms across fintech, payments, e-commerce, and energy",
  },
  {
    value: "2+",
    label: "Years of Technical Leadership",
    detail: "Led teams of 4–5 frontend engineers, architecture decisions & standards at Moniepoint and Visa",
  },
  {
    value: "3+",
    label: "Years in Fintech",
    detail: "High-reliability payments & merchant operations at Visa and Moniepoint",
  },
  {
    value: "3",
    label: "Live Independent Products",
    detail: "Snapcode, Tradedia, and Jobdia built 0 → 1 across UI, APIs, databases & cloud",
  },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "I'm a Senior Software Engineer based in Bengaluru, India, with 7+ years of experience—including 2+ years of hands-on technical leadership—designing and delivering scalable, high-performance, and accessible web applications.",
  "Across Moniepoint and Visa, I have led and mentored teams of 4–5 frontend engineers while staying deeply hands-on—driving architectural decisions, running technical design and code reviews, establishing engineering standards, and collaborating with product and cross-functional engineering teams on planning and delivery.",
  "My core expertise spans React, TypeScript, frontend system design, micro-frontends (Module Federation), test-driven development, web performance, security, and production reliability across fintech, digital payments, e-commerce, and enterprise platforms.",
  "Beyond enterprise leadership, I turn ideas into production-ready products. Through Snapcode, Tradedia, and Jobdia, I own the full stack end-to-end—spanning UX, AI integration, Python and Node.js APIs, PostgreSQL and Firebase databases, authentication, technical SEO, and cloud infrastructure.",
  "I am passionate about technical leadership, scalable frontend architecture, AI-assisted engineering workflows, and solving high-impact engineering problems.",
];

export const RECOGNITION: RecognitionItem[] = [
  {
    title: "Runner-Up, Visa Engineering Hackathon",
    context: "AI-Powered Image-to-Code Solution",
    description:
      "Built an LLM-driven prototype converting UI mockups into structured frontend components, laying the conceptual foundation for independent AI developer tooling.",
  },
  {
    title: "Open-Source React Contributions",
    context: "Composer & Community Libraries",
    description:
      "Contributed reusable component patterns and architecture improvements to React-based open-source libraries including Codebrahma's website builder, Composer.",
  },
];
