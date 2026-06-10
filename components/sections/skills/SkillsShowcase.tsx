"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { GradientOrb } from "@/components/shared/GradientOrb";
import { SkillCard } from "@/components/sections/skills/SkillCard";
import { SkillIcon } from "@/components/sections/skills/SkillIcon";
import {
  SKILL_FILTERS,
  SKILLS_SHOWCASE,
  SKILLS_SHOWCASE_CONTENT,
  type SkillCategory,
} from "@/lib/skills";
import { fadeInUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function SkillsShowcase() {
  const [activeFilter, setActiveFilter] = useState<SkillCategory>("all");

  const filteredSkills =
    activeFilter === "all"
      ? SKILLS_SHOWCASE
      : SKILLS_SHOWCASE.filter((s) => s.category === activeFilter);

  return (
    <section className="relative py-20 sm:py-28">
      <GradientOrb
        color="primary"
        size="lg"
        className="top-0 right-0 opacity-30"
      />
      <GradientOrb
        color="accent"
        size="md"
        className="bottom-0 left-0 opacity-20"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent"
      />

      <Container className="relative">
        <SectionHeading
          eyebrow={SKILLS_SHOWCASE_CONTENT.eyebrow}
          title={SKILLS_SHOWCASE_CONTENT.title}
          description={SKILLS_SHOWCASE_CONTENT.description}
          align="center"
        />

        {/* Filter pills */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 flex flex-wrap items-center justify-center gap-2"
        >
          {SKILL_FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              data-cursor="hover"
              className={cn(
                "relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                activeFilter === filter.id
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {activeFilter === filter.id && (
                <motion.span
                  layoutId="skill-filter-pill"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-accent"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{filter.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Circular progress grid */}
        <motion.div layout className="mt-14">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={activeFilter}
              className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-6"
            >
              {filteredSkills.map((skill, index) => (
                <SkillCard key={skill.id} skill={skill} index={index} />
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Animated skill bars */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeInUp}
          className="mt-20"
        >
          <div className="mb-8 flex items-center justify-between">
            <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              Proficiency breakdown
            </h3>
            <span className="text-sm text-muted-foreground">
              {filteredSkills.length} skill{filteredSkills.length !== 1 ? "s" : ""}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="glass rounded-2xl border border-border p-6 sm:p-8"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                {filteredSkills.map((skill, index) => (
                  <div key={skill.id} className="flex items-start gap-4">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-muted/30"
                      style={{ boxShadow: `0 0 20px ${skill.color}15` }}
                    >
                      <SkillIcon name={skill.icon} size={22} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <ProgressBar
                        label={skill.name}
                        value={skill.level}
                        delay={index * 0.06}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
