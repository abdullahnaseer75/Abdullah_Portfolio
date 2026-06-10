"use client";

import { Award, Trophy, Star, Target, Users, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ACHIEVEMENTS } from "@/lib/about";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const icons = [Trophy, Award, Star, Users, Target, Zap];

export function AboutAchievements() {
  return (
    <section className="relative py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent"
      />
      <Container className="relative">
        <SectionHeading
          eyebrow="Achievements"
          title="Milestones & recognition"
          description="Highlights from my career — measurable impact, team leadership, and industry recognition."
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {ACHIEVEMENTS.map((item, index) => {
            const Icon = icons[index % icons.length];
            return (
              <motion.div
                key={item.id}
                variants={fadeInUp}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group glass relative overflow-hidden rounded-2xl border border-border p-6 transition-all duration-500 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 sm:p-8"
              >
                <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-primary/5 transition-transform duration-500 group-hover:scale-150" />

                <div className="relative">
                  <div className="mb-5 flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 text-primary">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <span className="rounded-full border border-border bg-muted/50 px-2.5 py-0.5 text-xs font-mono text-muted-foreground">
                      {item.year}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>

                  <div className="mt-5 h-px w-full bg-gradient-to-r from-primary/40 via-accent/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
