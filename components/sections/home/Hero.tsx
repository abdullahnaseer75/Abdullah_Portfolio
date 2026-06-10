"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowDown,
  Download,
  Sparkles,
} from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
} from "framer-motion";
import { InteractiveButton } from "@/components/motion";
import { Container } from "@/components/shared/Container";
import { HeroBackground } from "./hero/HeroBackground";
import { HeroProfile } from "./hero/HeroProfile";
import { HeroSocialLinks } from "./hero/HeroSocialLinks";
import { TypingText } from "./hero/TypingText";
import { HERO, HERO_ROLES } from "@/lib/hero";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 0.6], [1, 0.95]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      mouseX.set(x);
      mouseY.set(y);

      if (spotlightRef.current) {
        spotlightRef.current.style.setProperty("--mouse-x", `${x}%`);
        spotlightRef.current.style.setProperty("--mouse-y", `${y}%`);
      }
    };

    section.addEventListener("mousemove", handleMouseMove);
    return () => section.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100dvh] items-center overflow-hidden"
    >
      <HeroBackground />

      {/* Mouse spotlight overlay */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="hero-spotlight pointer-events-none absolute inset-0 z-[1]"
        style={{ "--mouse-x": "50%", "--mouse-y": "50%" } as React.CSSProperties}
      />

      <Container className="relative z-10 pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32">
        <motion.div
          style={{ y: contentY, opacity: contentOpacity, scale: contentScale }}
          className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20"
        >
          {/* Left — Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="order-2 lg:order-1"
          >
            {/* Availability badge */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-border bg-muted/30 px-4 py-2 text-sm text-muted-foreground backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                {HERO.availability}
              </span>
            </motion.div>

            {/* Greeting */}
            <motion.p
              variants={itemVariants}
              className="mb-3 text-sm font-medium tracking-[0.2em] uppercase text-muted-foreground sm:text-base"
            >
              {HERO.greeting}
            </motion.p>

            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="text-display"
            >
              <span className="block text-foreground">{HERO.headline.split(" ")[0]}</span>
              <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent dark:from-white dark:via-white/90 dark:to-white/60">
                {HERO.headline.split(" ").slice(1).join(" ")}
              </span>
            </motion.h1>

            {/* Typing roles */}
            <motion.div
              variants={itemVariants}
              className="mt-4 h-10 text-xl font-medium sm:mt-5 sm:h-12 sm:text-2xl lg:text-3xl"
            >
              <TypingText words={HERO_ROLES} />
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {HERO.description}
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-4"
            >
              <InteractiveButton asChild size="lg" magnetic className="h-12 px-7 text-base shadow-lg shadow-primary/20">
                <Link href="/contact">
                  Hire Me
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </Link>
              </InteractiveButton>

              <InteractiveButton
                asChild
                variant="secondary"
                size="lg"
                magnetic
                magneticStrength={0.25}
                className="h-12 px-7 text-base"
              >
                <a href={HERO.resumeUrl} download="Abdullah-Naseer-Resume.pdf">
                  <Download className="h-4 w-4 transition-transform group-hover/btn:-translate-y-0.5" />
                  Download Resume
                </a>
              </InteractiveButton>
            </motion.div>

            {/* Social links */}
            <HeroSocialLinks className="mt-8 sm:mt-10" />
          </motion.div>

          {/* Right — Profile */}
          <div className="order-1 flex w-full justify-center lg:order-2 lg:justify-end">
            <div className="w-full max-w-[420px]">
              <HeroProfile />
            </div>
          </div>
        </motion.div>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        style={{ opacity: contentOpacity }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 lg:block"
      >
        <motion.a
          href="#tech-stack"
          className="group flex min-h-11 flex-col items-center gap-3 text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          aria-label="Scroll to tech stack section"
        >
          <span className="text-[10px] font-medium tracking-[0.25em] uppercase">
            Scroll
          </span>
          <div className="flex h-10 w-6 items-start justify-center rounded-full border border-border p-1.5">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="h-1.5 w-1 rounded-full bg-primary"
            />
          </div>
          <ArrowDown className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
        </motion.a>
      </motion.div>

      {/* Bottom fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent"
      />
    </section>
  );
}
