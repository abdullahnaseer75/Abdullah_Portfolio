"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/motion";
import { useReducedMotion } from "@/context/MotionContext";
import { FooterBrand } from "./FooterBrand";
import { FooterQuickLinks } from "./FooterQuickLinks";
import { FooterSocial } from "./FooterSocial";
import { FooterContact } from "./FooterContact";
import { FooterBottom } from "./FooterBottom";
import { ScrollToTopButton } from "./ScrollToTopButton";

function AnimatedTopBorder() {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
      />
    );
  }

  return (
    <div className="absolute inset-x-0 top-0 h-px overflow-hidden">
      <motion.div
        className="h-full w-[200%] bg-gradient-to-r from-transparent via-primary/60 to-transparent"
        animate={{ x: ["-50%", "0%"] }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}

function FooterBackground() {
  return (
    <>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-background via-background to-muted/40"
      />
      <div aria-hidden="true" className="absolute inset-0 opacity-40">
        <div className="absolute -top-32 left-[10%] h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute -bottom-32 right-[10%] h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
    </>
  );
}

export function Footer() {
  return (
    <>
      <ScrollToTopButton />

      <footer
        className="relative mt-auto overflow-hidden border-t border-border/50"
        role="contentinfo"
      >
        <FooterBackground />
        <AnimatedTopBorder />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-8 bottom-8 hidden rounded-3xl border border-border/30 sm:inset-x-8 lg:block"
        />

        <Container className="relative py-16 sm:py-20 lg:py-24">
          <Reveal variant="fadeUp">
            <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5">
                <FooterBrand />
              </div>
              <div className="lg:col-span-2">
                <FooterQuickLinks />
              </div>
              <div className="lg:col-span-2">
                <FooterSocial />
              </div>
              <div className="lg:col-span-3">
                <FooterContact />
              </div>
            </div>
          </Reveal>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="my-10 h-px origin-left bg-gradient-to-r from-primary/50 via-border to-accent/50 sm:my-12"
            aria-hidden="true"
          />

          <FooterBottom />
        </Container>
      </footer>
    </>
  );
}
