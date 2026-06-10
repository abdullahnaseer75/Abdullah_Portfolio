"use client";

import { MapPin, Briefcase } from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { GradientOrb } from "@/components/shared/GradientOrb";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { AnimatedText } from "@/components/shared/AnimatedText";
import { ProfileImage } from "@/components/shared/ProfileImage";
import { ABOUT_PAGE, ABOUT_STATS } from "@/lib/about";
import { fadeInUp, staggerContainer, slideInRight } from "@/lib/animations";

function AboutProfileImage() {
  return (
    <motion.div
      variants={slideInRight}
      initial="hidden"
      animate="visible"
      className="relative mx-auto w-full max-w-[420px] lg:mx-0"
    >
      <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-primary/30 via-accent/20 to-transparent blur-2xl" />
      <motion.div
        animate={{ y: [-6, 6, -6] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        <div className="glass overflow-hidden rounded-3xl border border-border p-2 shadow-2xl shadow-primary/10">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-muted/30">
            <ProfileImage size="hero" variant="full" />
            <div className="animate-shimmer pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-foreground/[0.03] to-transparent" />
          </div>
        </div>
        <div className="absolute -bottom-3 -right-3 glass rounded-xl border border-border px-4 py-2 text-xs font-medium shadow-lg">
          <span className="text-emerald-500">●</span> Available
        </div>
      </motion.div>
    </motion.div>
  );
}

export function AboutIntroduction() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <GradientOrb color="primary" size="lg" className="-top-32 -right-32 opacity-40" />
      <GradientOrb color="accent" size="md" className="-bottom-20 -left-20 opacity-30" />

      <Container>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-20"
        >
          <div>
            <motion.p
              variants={fadeInUp}
              className="mb-4 text-sm font-medium tracking-widest uppercase text-primary"
            >
              {ABOUT_PAGE.eyebrow}
            </motion.p>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              <AnimatedText text={ABOUT_PAGE.title} as="span" />
            </h1>

            <motion.p
              variants={fadeInUp}
              className="mt-4 text-lg font-medium text-muted-foreground"
            >
              {ABOUT_PAGE.subtitle}
            </motion.p>

            <motion.div variants={fadeInUp} className="mt-6 space-y-4">
              {ABOUT_PAGE.personalStory.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-relaxed text-muted-foreground sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-6"
            >
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0 text-primary" />
                {ABOUT_PAGE.location}
              </span>
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <Briefcase className="h-4 w-4 shrink-0 text-primary" />
                {ABOUT_PAGE.availability}
              </span>
            </motion.div>
          </div>

          <AboutProfileImage />
        </motion.div>

        {/* Statistics */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-20 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6"
        >
          {ABOUT_STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={fadeInUp}
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="glass group rounded-2xl border border-border p-6 text-center transition-colors hover:border-primary/20 sm:p-8"
            >
              <p className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                  duration={2 + index * 0.2}
                />
              </p>
              <p className="mt-2 text-xs font-medium text-muted-foreground sm:text-sm">
                {stat.label}
              </p>
              <div className="mx-auto mt-4 h-0.5 w-0 bg-gradient-to-r from-primary to-accent transition-all duration-500 group-hover:w-12" />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
