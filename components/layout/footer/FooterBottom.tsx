"use client";

import { SITE } from "@/lib/constants";
import { FOOTER } from "@/lib/footer";
import { Reveal } from "@/components/motion";

export function FooterBottom() {
  const year = new Date().getFullYear();

  return (
    <Reveal variant="fadeUp" delay={0.1}>
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          &copy; {year} {SITE.name}. All rights reserved.
        </p>
        <p className="text-sm text-muted-foreground">{FOOTER.craftedWith}</p>
      </div>
    </Reveal>
  );
}
