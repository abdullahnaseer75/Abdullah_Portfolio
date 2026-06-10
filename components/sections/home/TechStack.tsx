"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { PageSection } from "@/components/shared/PageSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TECH_STACK } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function TechStack() {
  return (
    <PageSection id="tech-stack">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.03] to-transparent"
      />
      <Container className="relative">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Tools I work with daily"
          description="A modern toolkit focused on performance, developer experience, and design excellence."
          align="center"
        />

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 flex flex-wrap items-center justify-center gap-3 sm:mt-16 sm:gap-4"
          aria-label="Technologies"
        >
          {TECH_STACK.map((tech) => (
            <motion.li
              key={tech}
              variants={fadeInUp}
              whileHover={{ scale: 1.06, y: -4 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
            >
              <span className="interactive-pill glass-premium group relative inline-flex cursor-default overflow-hidden rounded-full px-5 py-2.5 text-sm font-medium text-foreground transition-all duration-350 hover:border-primary/35 hover:shadow-glow sm:px-6 sm:py-3 sm:text-base">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-350 group-hover:opacity-100"
                >
                  <span className="btn-shine absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
                </span>
                <span className="relative">{tech}</span>
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </PageSection>
  );
}
