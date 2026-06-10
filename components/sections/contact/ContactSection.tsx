"use client";

import { Container } from "@/components/shared/Container";
import { Reveal } from "@/components/motion";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { AvailabilityStatus } from "@/components/sections/contact/AvailabilityStatus";
import { ContactInformation } from "@/components/sections/contact/ContactInformation";
import { ContactSocialLinks } from "@/components/sections/contact/ContactSocialLinks";

export function ContactSection() {
  return (
    <section className="pb-24 sm:pb-32">
      <Container>
        <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
          <Reveal variant="slideLeft" className="lg:col-span-3">
            <ContactForm />
          </Reveal>

          <aside className="flex flex-col gap-8 lg:col-span-2">
            <Reveal variant="slideRight" delay={0.1}>
              <AvailabilityStatus />
            </Reveal>
            <Reveal variant="slideRight" delay={0.15}>
              <ContactInformation />
            </Reveal>
            <Reveal variant="slideRight" delay={0.2}>
              <ContactSocialLinks />
            </Reveal>
          </aside>
        </div>
      </Container>
    </section>
  );
}
