export type SkillCategory =
  | "all"
  | "core"
  | "framework"
  | "styling"
  | "animation"
  | "tools";

export interface SkillShowcaseItem {
  id: string;
  name: string;
  level: number;
  category: Exclude<SkillCategory, "all">;
  color: string;
  icon: SkillIconName;
}

export type SkillIconName =
  | "html"
  | "css"
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs"
  | "tailwind"
  | "redux"
  | "framer"
  | "gsap"
  | "git"
  | "github";

export const SKILL_FILTERS: { id: SkillCategory; label: string }[] = [
  { id: "all", label: "All Skills" },
  { id: "core", label: "Core" },
  { id: "framework", label: "Frameworks" },
  { id: "styling", label: "Styling" },
  { id: "animation", label: "Animation" },
  { id: "tools", label: "Tools" },
];

export const SKILLS_SHOWCASE: SkillShowcaseItem[] = [
  { id: "html", name: "HTML", level: 98, category: "core", color: "#E34F26", icon: "html" },
  { id: "css", name: "CSS", level: 96, category: "core", color: "#1572B6", icon: "css" },
  { id: "javascript", name: "JavaScript", level: 94, category: "core", color: "#F7DF1E", icon: "javascript" },
  { id: "typescript", name: "TypeScript", level: 92, category: "core", color: "#3178C6", icon: "typescript" },
  { id: "react", name: "React", level: 95, category: "framework", color: "#61DAFB", icon: "react" },
  { id: "nextjs", name: "Next.js", level: 93, category: "framework", color: "#ffffff", icon: "nextjs" },
  { id: "tailwind", name: "Tailwind CSS", level: 94, category: "styling", color: "#06B6D4", icon: "tailwind" },
  { id: "redux", name: "Redux", level: 85, category: "framework", color: "#764ABC", icon: "redux" },
  { id: "framer", name: "Framer Motion", level: 88, category: "animation", color: "#FF4F00", icon: "framer" },
  { id: "gsap", name: "GSAP", level: 86, category: "animation", color: "#88CE02", icon: "gsap" },
  { id: "git", name: "Git", level: 90, category: "tools", color: "#F05032", icon: "git" },
  { id: "github", name: "GitHub", level: 92, category: "tools", color: "#ffffff", icon: "github" },
];

export const SKILLS_SHOWCASE_CONTENT = {
  eyebrow: "Skills",
  title: "Technical expertise",
  description:
    "A curated stack of technologies I use daily to build fast, accessible, and visually stunning web applications.",
} as const;
