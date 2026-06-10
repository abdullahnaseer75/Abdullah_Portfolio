"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Magnetic } from "@/components/motion";
import { ProfileImage } from "@/components/shared/ProfileImage";
import { SITE } from "@/lib/constants";

export function NavbarBrand() {
  return (
    <Magnetic strength={0.25}>
      <Link
        href="/"
        data-cursor="hover"
        aria-label={`${SITE.name} — Home`}
        className="group flex items-center gap-2.5 text-lg font-semibold tracking-tight"
      >
        <motion.span
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          className="relative flex shrink-0 overflow-hidden rounded-full border border-primary/20 bg-background/50 shadow-lg shadow-primary/15 ring-1 ring-white/10"
        >
          <ProfileImage size="md" priority shape="circle" />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        </motion.span>
        <span className="hidden bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text transition-opacity group-hover:opacity-80 sm:inline">
          {SITE.name.split(" ")[0]}
        </span>
      </Link>
    </Magnetic>
  );
}
