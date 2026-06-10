"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { GradientOrb } from "@/components/shared/GradientOrb";
import { AnimatedText } from "@/components/shared/AnimatedText";
import { SERVICES_PAGE } from "@/lib/services";
import { fadeInUp } from "@/lib/animations";

export function ServicesHero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <GradientOrb color="accent" size="lg" className="-top-32 -left-32 opacity-40" />
      <GradientOrb color="primary" size="md" className="top-1/2 -right-20 opacity-30" />

      {/* Floating shapes */}
      <motion.div
        animate={{ y: [-20, 20, -20], rotate: [0, 5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-40 left-[10%] h-20 w-20 rounded-2xl border border-primary/10 bg-primary/5 backdrop-blur-sm"
      />
      <motion.div
        animate={{ y: [20, -20, 20], rotate: [0, -5, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="pointer-events-none absolute bottom-20 right-[15%] h-16 w-16 rounded-full border border-accent/10 bg-accent/5 backdrop-blur-sm"
      />
      <motion.div
        animate={{ y: [-15, 15, -15] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="pointer-events-none absolute top-1/3 right-[30%] h-3 w-3 rounded-full bg-primary/40"
      />

      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="mb-4 text-sm font-medium tracking-widest uppercase text-primary"
          >
            {SERVICES_PAGE.eyebrow}
          </motion.p>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            <AnimatedText text={SERVICES_PAGE.title} as="span" />
          </h1>

          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg font-medium text-muted-foreground"
          >
            {SERVICES_PAGE.subtitle}
          </motion.p>

          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.35 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {SERVICES_PAGE.description}
          </motion.p>
        </div>
      </Container>
    </section>
  );
}
