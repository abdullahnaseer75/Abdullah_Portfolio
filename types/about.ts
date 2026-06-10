export interface AboutStat {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  description: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  year: string;
}

export interface SkillProficiency {
  name: string;
  level: number;
  category: "frontend" | "tools" | "design";
}

export interface Technology {
  name: string;
  category: "core" | "styling" | "motion" | "tools";
}
