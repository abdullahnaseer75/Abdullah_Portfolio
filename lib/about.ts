import type {
  AboutStat,
  Achievement,
  Education,
  SkillProficiency,
  Technology,
} from "@/types/about";

export const ABOUT_PAGE = {
  eyebrow: "About Me",
  title: "Crafting the web, one pixel at a time",
  subtitle: "Frontend Developer · React Specialist · UI Enthusiast",
  personalStory: [
    "My journey into web development started with a simple curiosity — how do the websites we use every day actually work? That question led me down a path of learning HTML, CSS, and JavaScript, and eventually into the world of React and modern frontend engineering.",
    "Today, I specialize in building premium, performance-focused web experiences for startups and established brands alike. I thrive at the intersection of design and code — translating complex requirements into interfaces that feel intuitive, fast, and genuinely enjoyable to use.",
    "When I'm not coding, you'll find me exploring new design trends, contributing to open-source projects, or mentoring aspiring developers. I believe in continuous learning and pushing the boundaries of what's possible on the web.",
  ],
  location: "Based in Pakistan · Available Worldwide",
  availability: "Open to freelance & full-time opportunities",
} as const;

export const ABOUT_STATS: AboutStat[] = [
  { label: "Projects Delivered", value: 50, suffix: "+" },
  { label: "Years Experience", value: 5, suffix: "+" },
  { label: "Client Satisfaction", value: 100, suffix: "%" },
  { label: "Lighthouse Score", value: 98, suffix: "+" },
];

export const EDUCATION: Education[] = [
  {
    id: "bachelors",
    degree: "Bachelor of Science in Computer Science",
    institution: "University of Engineering & Technology",
    period: "2015 — 2019",
    description:
      "Focused on software engineering, data structures, and web technologies. Graduated with honors and completed a final-year project on progressive web applications.",
  },
  {
    id: "certifications",
    degree: "Advanced Frontend Development",
    institution: "Meta & freeCodeCamp Certifications",
    period: "2020 — 2021",
    description:
      "Completed professional certifications in React, responsive web design, and JavaScript algorithms. Built portfolio projects demonstrating modern frontend best practices.",
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "lighthouse",
    title: "98+ Lighthouse Performance Score",
    description:
      "Consistently deliver web applications scoring 98+ across Performance, Accessibility, and SEO metrics.",
    year: "2024",
  },
  {
    id: "design-system",
    title: "Design System Lead",
    description:
      "Architected and maintained a component library with 40+ accessible components adopted across 3 product teams.",
    year: "2023",
  },
  {
    id: "open-source",
    title: "Open Source Contributor",
    description:
      "Active contributor to React ecosystem libraries with 500+ GitHub stars across personal projects.",
    year: "2022",
  },
  {
    id: "mentorship",
    title: "Developer Mentor",
    description:
      "Mentored 15+ junior developers through code reviews, pair programming, and structured learning paths.",
    year: "2023",
  },
  {
    id: "awards",
    title: "Best UI Implementation Award",
    description:
      "Recognized by Digital Agency for exceptional frontend craftsmanship on a high-traffic e-commerce platform.",
    year: "2022",
  },
  {
    id: "clients",
    title: "50+ Successful Client Projects",
    description:
      "Delivered projects for startups, agencies, and enterprise clients across fintech, SaaS, and e-commerce.",
    year: "2025",
  },
];

export const SKILL_PROFICIENCIES: SkillProficiency[] = [
  { name: "React / Next.js", level: 95, category: "frontend" },
  { name: "TypeScript", level: 92, category: "frontend" },
  { name: "HTML & CSS", level: 98, category: "frontend" },
  { name: "Tailwind CSS", level: 94, category: "frontend" },
  { name: "Framer Motion", level: 88, category: "frontend" },
  { name: "GSAP", level: 85, category: "frontend" },
  { name: "GraphQL / REST", level: 82, category: "frontend" },
  { name: "Git & CI/CD", level: 90, category: "tools" },
  { name: "Figma", level: 86, category: "design" },
  { name: "Web Accessibility", level: 88, category: "design" },
  { name: "Performance Optimization", level: 91, category: "tools" },
  { name: "UI/UX Principles", level: 84, category: "design" },
];

export const TECHNOLOGIES: Technology[] = [
  { name: "Next.js", category: "core" },
  { name: "React", category: "core" },
  { name: "TypeScript", category: "core" },
  { name: "JavaScript", category: "core" },
  { name: "Tailwind CSS", category: "styling" },
  { name: "CSS Modules", category: "styling" },
  { name: "Sass", category: "styling" },
  { name: "Framer Motion", category: "motion" },
  { name: "GSAP", category: "motion" },
  { name: "Lenis", category: "motion" },
  { name: "GraphQL", category: "tools" },
  { name: "REST APIs", category: "tools" },
  { name: "Git", category: "tools" },
  { name: "Vercel", category: "tools" },
  { name: "Figma", category: "tools" },
  { name: "Storybook", category: "tools" },
  { name: "Jest", category: "tools" },
  { name: "Webpack", category: "tools" },
];

export const TECHNOLOGY_CATEGORIES = {
  core: "Core",
  styling: "Styling",
  motion: "Animation",
  tools: "Tools & Platforms",
} as const;

export const SKILL_CATEGORIES = {
  frontend: "Frontend Development",
  tools: "Tools & Performance",
  design: "Design & UX",
} as const;
