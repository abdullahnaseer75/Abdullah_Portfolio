"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { GradientOrb } from "@/components/shared/GradientOrb";
import { ServiceCard } from "@/components/sections/services/ServiceCard";
import { SERVICE_ITEMS } from "@/lib/services";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function ServiceCards() {
  return (
    <section className="relative py-20 sm:py-28">
      <GradientOrb
        color="primary"
        size="lg"
        className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20"
      />

      {/* Floating background elements */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute top-20 right-[5%] h-64 w-64 rounded-full border border-dashed border-primary/10"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [-30, 30, -30] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-32 left-[8%] h-2 w-2 rounded-full bg-accent/50"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [30, -30, 30] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/3 left-[20%] h-1.5 w-1.5 rounded-full bg-primary/50"
      />

      <Container className="relative">
        <SectionHeading
          eyebrow="What I Offer"
          title="Services tailored to your goals"
          description="Six specialized offerings covering every stage of your frontend project — from concept to launch."
          align="center"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {SERVICE_ITEMS.map((service, index) => (
            <motion.div key={service.id} variants={fadeInUp}>
              <ServiceCard service={service} index={index} />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
