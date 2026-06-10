"use client";

import { motion } from "framer-motion";
import { CircularProgress } from "@/components/shared/CircularProgress";
import { SkillIcon } from "@/components/sections/skills/SkillIcon";
import type { SkillShowcaseItem } from "@/lib/skills";
import { cn } from "@/lib/utils";

interface SkillCardProps {
  skill: SkillShowcaseItem;
  index: number;
}

export function SkillCard({ skill, index }: SkillCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -10 }}
      transition={{
        duration: 0.4,
        delay: index * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -8, scale: 1.03 }}
      className="group relative"
    >
      <div
        className="absolute -inset-px rounded-2xl opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-60"
        style={{ background: `linear-gradient(135deg, ${skill.color}, transparent)` }}
      />

      <div className="glass relative flex flex-col items-center rounded-2xl border border-border p-6 transition-all duration-500 group-hover:border-primary/20 group-hover:shadow-xl group-hover:shadow-primary/5">
        <CircularProgress
          value={skill.level}
          color={skill.color}
          delay={index * 0.06}
          size={110}
          strokeWidth={3.5}
        >
          <SkillIcon name={skill.icon} size={32} />
        </CircularProgress>

        <h3 className="mt-4 text-sm font-semibold text-foreground sm:text-base">
          {skill.name}
        </h3>
        <p
          className="mt-1 text-xs font-mono tabular-nums"
          style={{ color: skill.color }}
        >
          {skill.level}%
        </p>

        <div
          className={cn(
            "mt-3 h-0.5 w-0 rounded-full transition-all duration-500 group-hover:w-10",
          )}
          style={{ backgroundColor: skill.color }}
        />
      </div>
    </motion.div>
  );
}
