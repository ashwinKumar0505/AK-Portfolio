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
    "Building scalable web applications, modern frontend architectures, and AI-powered digital products.",
  intro:
    "I am a Senior Software Engineer with 7+ years of experience specializing in React, TypeScript, frontend architecture, and scalable web applications, including 3+ years in fintech. Beyond enterprise engineering, I build and launch independent products that solve real-world problems.",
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
    value: "3+",
    label: "Years in Fintech",
    detail: "High-reliability payments & merchant operations at Visa and Moniepoint",
  },
  {
    value: "3",
    label: "Live Independent Products",
    detail: "Snapcode, Tradedia, and Jobdia designed, engineered, and deployed live",
  },
  {
    value: "0 → 1",
    label: "End-to-End Product Development",
    detail: "From architecture and AI workflows to APIs, databases, and cloud ops",
  },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "I'm a Senior Software Engineer based in Bengaluru, India, with over seven years of experience building scalable web applications and digital products.",
  "My expertise lies in React, TypeScript, frontend architecture, micro-frontends, performance optimization, and building maintainable engineering solutions.",
  "I've worked across fintech, digital payments, e-commerce, and enterprise applications, contributing to complex application modernization initiatives and collaborating with cross-functional teams.",
  "Beyond my professional work, I enjoy turning ideas into production-ready products. Through Snapcode, Tradedia, and Jobdia, I have expanded my experience across AI integration, backend development, databases, cloud infrastructure, authentication, SaaS product development, and digital product growth.",
  "I am particularly interested in frontend architecture, AI-powered applications, developer tools, and solving meaningful engineering problems.",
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
