"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { PageSection } from "@/components/shared/PageSection";
import { GradientOrb } from "@/components/shared/GradientOrb";
import { Reveal, InteractiveButton } from "@/components/motion";

export function CTA() {
  return (
    <PageSection size="sm">
      <Container>
        <Reveal
          variant="scale"
          className="gradient-border relative overflow-hidden rounded-3xl shadow-premium"
        >
          <GradientOrb
            color="primary"
            size="lg"
            className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-50"
          />

          <div className="relative glass-premium px-6 py-14 text-center sm:px-12 sm:py-20">
            <h2 className="text-h2 mx-auto max-w-3xl text-foreground">
              Ready to build something{" "}
              <span className="gradient-text">exceptional?</span>
            </h2>
            <p className="text-body-lg mx-auto mt-4 max-w-lg text-muted-foreground">
              Let&apos;s collaborate on your next project and create a web
              experience your users will love.
            </p>
            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-4">
              <InteractiveButton asChild size="lg" magnetic className="w-full sm:w-auto">
                <Link href="/contact">
                  Get in Touch
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </InteractiveButton>
              <InteractiveButton
                asChild
                variant="secondary"
                size="lg"
                magnetic
                magneticStrength={0.25}
                className="w-full sm:w-auto"
              >
                <Link href="/services">View Services</Link>
              </InteractiveButton>
            </div>
          </div>
        </Reveal>
      </Container>
    </PageSection>
  );
}
