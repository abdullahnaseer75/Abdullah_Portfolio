"use client";

import { GraduationCap } from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Timeline, TimelineItem } from "@/components/shared/Timeline";
import { EDUCATION } from "@/lib/about";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function AboutEducation() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation"
          description="Formal education and continuous learning that shaped my approach to software craftsmanship."
          align="center"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeInUp}
          className="mx-auto mt-8 flex max-w-md items-center justify-center gap-3 rounded-full border border-border bg-muted/30 px-5 py-2.5"
        >
          <GraduationCap className="h-4 w-4 text-primary" />
          <span className="text-sm text-muted-foreground">
            Lifelong learner · Always upskilling
          </span>
        </motion.div>

        <Timeline
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mx-auto mt-16 max-w-3xl"
        >
          {EDUCATION.map((item, index) => (
            <TimelineItem
              key={item.id}
              title={item.degree}
              subtitle={item.institution}
              period={item.period}
              description={item.description}
              isLast={index === EDUCATION.length - 1}
              index={index}
            />
          ))}
        </Timeline>
      </Container>
    </section>
  );
}
