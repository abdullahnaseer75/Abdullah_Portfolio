"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Timeline, TimelineItem } from "@/components/shared/Timeline";
import { EXPERIENCES } from "@/lib/constants";
import { staggerContainer } from "@/lib/animations";

export function ExperienceSummary() {
  return (
    <section className="relative py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent"
      />
      <Container className="relative">
        <SectionHeading
          eyebrow="Experience"
          title="Professional journey"
          description="A track record of delivering high-impact frontend solutions across startups, agencies, and enterprise teams."
        />

        <Timeline
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 lg:mt-20"
        >
          {EXPERIENCES.map((exp, index) => (
            <TimelineItem
              key={exp.id}
              title={exp.role}
              subtitle={exp.company}
              period={exp.period}
              description={exp.description}
              isLast={index === EXPERIENCES.length - 1}
              index={index}
            />
          ))}
        </Timeline>
      </Container>
    </section>
  );
}
