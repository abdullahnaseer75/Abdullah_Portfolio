"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ProfileImage } from "@/components/shared/ProfileImage";
import { SITE } from "@/lib/constants";

export function FooterBrand() {
  return (
    <div className="lg:col-span-2">
      <Link
        href="/"
        data-cursor="hover"
        aria-label={`${SITE.name} — Home`}
        className="group inline-flex items-center gap-3"
      >
        <motion.span
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          className="relative flex shrink-0 overflow-hidden rounded-full border border-primary/20 bg-background/50 shadow-lg shadow-primary/15 ring-1 ring-white/10"
        >
          <ProfileImage size="md" shape="circle" />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        </motion.span>
        <span className="text-lg font-semibold tracking-tight">{SITE.name}</span>
      </Link>

      <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
        {SITE.description}
      </p>

      <p className="mt-3 text-sm font-medium text-foreground/80">{SITE.tagline}</p>
    </div>
  );
}
