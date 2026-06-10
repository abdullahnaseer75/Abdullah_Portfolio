"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { InteractiveButton } from "@/components/motion";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PROCESS_STEPS } from "@/lib/constants";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function Process() {
  return (
    <section className="relative py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"
      />
      <Container>
        <SectionHeading
          eyebrow="Process"
          title="How we'll work together"
          description="A transparent, collaborative workflow designed to deliver results on time and on budget."
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PROCESS_STEPS.map((step, index) => (
            <motion.div
              key={step.step}
              variants={fadeInUp}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group relative"
            >
              <div className="glass relative h-full overflow-hidden rounded-2xl border border-border p-6 transition-all duration-500 group-hover:border-primary/20 sm:p-8">
                <div className="absolute -top-8 -right-8 h-24 w-24 rounded-full bg-primary/5 transition-transform duration-500 group-hover:scale-150" />
                <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-sm font-bold text-white">
                  {step.step}
                </span>
                <h3 className="relative mt-4 text-lg font-semibold">{step.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
                {index < PROCESS_STEPS.length - 1 && (
                  <div className="absolute top-1/2 -right-3 hidden h-px w-6 bg-gradient-to-r from-primary/40 to-transparent lg:block" />
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <InteractiveButton asChild size="lg" magnetic>
            <Link href="/contact">
              Start Your Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
            </Link>
          </InteractiveButton>
        </motion.div>
      </Container>
    </section>
  );
}
