"use client";

import { Container } from "@/components/shared/Container";
import { GradientOrb } from "@/components/shared/GradientOrb";
import { TextReveal } from "@/components/motion";
import { Reveal } from "@/components/motion";
import { CONTACT_PAGE } from "@/lib/contact";

export function ContactHero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-12 sm:pt-36 sm:pb-16">
      <GradientOrb color="primary" size="lg" className="-top-32 -right-32 opacity-40" />
      <GradientOrb color="accent" size="md" className="-bottom-20 -left-20 opacity-25" />

      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Reveal variant="fade">
            <p className="mb-4 text-sm font-medium tracking-widest uppercase text-primary">
              {CONTACT_PAGE.eyebrow}
            </p>
          </Reveal>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            <TextReveal text={CONTACT_PAGE.title} as="span" />
          </h1>

          <Reveal variant="fadeUp" delay={0.2}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {CONTACT_PAGE.description}
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
