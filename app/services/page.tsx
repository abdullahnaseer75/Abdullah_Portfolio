import type { Metadata } from "next";
import { ServicesHero } from "@/components/sections/services/ServicesHero";
import { ServiceCards } from "@/components/sections/services/ServiceCards";
import { Process } from "@/components/sections/services/Process";
import { CTA } from "@/components/sections/home/CTA";
import { servicesMetadata } from "@/lib/seo";

export const metadata: Metadata = servicesMetadata;

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServiceCards />
      <Process />
      <CTA />
    </>
  );
}
