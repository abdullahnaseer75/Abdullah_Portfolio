export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  href?: string;
  year: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Skill {
  name: string;
  category: "frontend" | "tools" | "design";
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}
