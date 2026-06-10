"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { TECHNOLOGIES, TECHNOLOGY_CATEGORIES } from "@/lib/about";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function AboutTechnologies() {
  const categories = ["core", "styling", "motion", "tools"] as const;

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Technologies"
          title="Tools of the trade"
          description="The modern stack I use to build fast, scalable, and beautifully crafted web applications."
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-8 sm:grid-cols-2"
        >
          {categories.map((category) => (
            <motion.div
              key={category}
              variants={fadeInUp}
              className="glass rounded-2xl border border-border p-6 sm:p-8"
            >
              <h3 className="mb-6 flex items-center gap-2 text-sm font-semibold tracking-widest uppercase text-primary">
                <span className="h-1 w-6 rounded-full bg-gradient-to-r from-primary to-accent" />
                {TECHNOLOGY_CATEGORIES[category]}
              </h3>
              <div className="flex flex-wrap gap-2">
                {TECHNOLOGIES.filter((t) => t.category === category).map(
                  (tech, index) => (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: index * 0.05,
                        duration: 0.35,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={{ scale: 1.05, y: -2 }}
                    >
                      <Badge
                        variant="secondary"
                        className="cursor-default px-4 py-1.5 text-sm transition-colors hover:border-primary/30 hover:bg-primary/10"
                      >
                        {tech.name}
                      </Badge>
                    </motion.div>
                  ),
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Marquee-style full stack strip */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 overflow-hidden rounded-2xl border border-border bg-muted/20 py-4"
        >
          <div className="flex animate-[scroll_30s_linear_infinite] gap-3 whitespace-nowrap">
            {[...TECHNOLOGIES, ...TECHNOLOGIES].map((tech, i) => (
              <span
                key={`${tech.name}-${i}`}
                className="inline-flex shrink-0 items-center rounded-full border border-border bg-background/80 px-4 py-1.5 text-sm font-medium text-muted-foreground"
              >
                {tech.name}
              </span>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
