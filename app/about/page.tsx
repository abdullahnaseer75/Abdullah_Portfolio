import type { Metadata } from "next";
import { AboutIntroduction } from "@/components/sections/about/AboutIntroduction";
import { ExperienceSummary } from "@/components/sections/about/ExperienceSummary";
import { AboutEducation } from "@/components/sections/about/AboutEducation";
import { SkillsShowcase } from "@/components/sections/skills/SkillsShowcase";
import { AboutTechnologies } from "@/components/sections/about/AboutTechnologies";
import { AboutAchievements } from "@/components/sections/about/AboutAchievements";
import { CTA } from "@/components/sections/home/CTA";
import { aboutMetadata } from "@/lib/seo";

export const metadata: Metadata = aboutMetadata;

export default function AboutPage() {
  return (
    <>
      <AboutIntroduction />
      <ExperienceSummary />
      <AboutEducation />
      <SkillsShowcase />
      <AboutTechnologies />
      <AboutAchievements />
      <CTA />
    </>
  );
}
