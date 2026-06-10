import type {
  Experience,
  NavItem,
  ProcessStep,
  Service,
  Skill,
  SocialLink,
} from "@/types";

export const SITE = {
  name: "Abdullah Naseer",
  title: "Abdullah Naseer — Frontend Developer",
  description:
    "Frontend developer crafting premium, performant web experiences with React, Next.js, and modern design systems.",
  url: "https://abdullahnaseer.dev",
  email: "Abdullahnaseer75a@gmail.com",
  location: "Available Worldwide",
  role: "Frontend Developer",
  tagline: "Building digital experiences that feel effortless.",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "GitHub", href: "https://github.com", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
  { label: "Twitter", href: "https://twitter.com", icon: "twitter" },
];

export const TECH_STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "GSAP",
  "GraphQL",
  "Figma",
];

export const SERVICES: Service[] = [
  {
    id: "web-development",
    title: "Web Development",
    description:
      "Pixel-perfect, responsive websites and web apps built with modern frameworks and best practices.",
    icon: "code",
    features: [
      "React & Next.js applications",
      "Performance optimization",
      "SEO & accessibility",
      "API integration",
    ],
  },
  {
    id: "ui-implementation",
    title: "UI Implementation",
    description:
      "Translating Figma designs into production-ready interfaces with meticulous attention to detail.",
    icon: "layout",
    features: [
      "Design-to-code workflow",
      "Component architecture",
      "Responsive layouts",
      "Micro-interactions",
    ],
  },
  {
    id: "motion-design",
    title: "Motion & Interaction",
    description:
      "Smooth animations and scroll experiences that elevate your brand without sacrificing performance.",
    icon: "sparkles",
    features: [
      "Framer Motion & GSAP",
      "Scroll-driven animations",
      "Page transitions",
      "Loading experiences",
    ],
  },
  {
    id: "consulting",
    title: "Frontend Consulting",
    description:
      "Architecture reviews, tech stack guidance, and hands-on support for your development team.",
    icon: "lightbulb",
    features: [
      "Code audits",
      "Performance reviews",
      "Team mentoring",
      "Technical strategy",
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: "Discovery",
    description:
      "Understanding your goals, audience, and technical requirements to define a clear roadmap.",
  },
  {
    step: 2,
    title: "Design & Plan",
    description:
      "Wireframes, component architecture, and sprint planning aligned with your timeline.",
  },
  {
    step: 3,
    title: "Development",
    description:
      "Iterative builds with regular demos, clean code, and performance baked in from day one.",
  },
  {
    step: 4,
    title: "Launch & Support",
    description:
      "Thorough QA, deployment, and ongoing optimization to keep your product running smoothly.",
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: "senior-frontend",
    role: "Senior Frontend Developer",
    company: "Tech Studio",
    period: "2023 — Present",
    description:
      "Lead frontend development for SaaS products serving 50K+ users. Built design systems, improved Core Web Vitals by 40%, and mentored junior developers.",
  },
  {
    id: "frontend-dev",
    role: "Frontend Developer",
    company: "Digital Agency",
    period: "2021 — 2023",
    description:
      "Delivered 20+ client projects using React and Next.js. Specialized in animation-heavy marketing sites and e-commerce experiences.",
  },
  {
    id: "junior-dev",
    role: "Junior Web Developer",
    company: "Startup Inc.",
    period: "2019 — 2021",
    description:
      "Built responsive landing pages and internal tools. Gained foundation in JavaScript, CSS architecture, and collaborative workflows.",
  },
];

export const SKILLS: Skill[] = [
  { name: "React / Next.js", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "Framer Motion", category: "frontend" },
  { name: "GSAP", category: "frontend" },
  { name: "GraphQL / REST", category: "frontend" },
  { name: "Git & CI/CD", category: "tools" },
  { name: "Figma", category: "design" },
  { name: "Storybook", category: "tools" },
  { name: "Vercel / AWS", category: "tools" },
  { name: "UI/UX Principles", category: "design" },
  { name: "Web Accessibility", category: "design" },
];

export const ABOUT_CONTENT = {
  intro:
    "I'm Abdullah Naseer, a frontend developer passionate about crafting interfaces that blend aesthetic refinement with technical excellence. With years of experience shipping production web applications, I help brands and startups turn ambitious ideas into polished digital products.",
  philosophy:
    "I believe great frontend work sits at the intersection of design, engineering, and user empathy. Every pixel, animation, and interaction should serve a purpose — creating experiences that feel intuitive, fast, and genuinely delightful.",
  stats: [
    { label: "Projects Delivered", value: "50+" },
    { label: "Years Experience", value: "5+" },
    { label: "Client Satisfaction", value: "100%" },
    { label: "Lighthouse Score", value: "98+" },
  ],
};
