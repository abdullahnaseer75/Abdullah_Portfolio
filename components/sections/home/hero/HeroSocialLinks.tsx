"use client";

import { motion } from "framer-motion";
import { AnimatedIcon } from "@/components/motion";
import { SocialIcon } from "@/components/shared/SocialIcon";
import { SOCIAL_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface HeroSocialLinksProps {
  className?: string;
}

export function HeroSocialLinks({ className }: HeroSocialLinksProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className={cn("flex items-center gap-3", className)}
    >
      {SOCIAL_LINKS.map((link, index) => (
        <motion.a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
          data-cursor="hover"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.3 + index * 0.1 }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.94 }}
          className="group flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-muted/30 text-muted-foreground backdrop-blur-sm transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-foreground hover:shadow-md hover:shadow-primary/10"
        >
          <AnimatedIcon variant="bounce">
            <SocialIcon
              name={link.icon as "github" | "linkedin" | "twitter"}
            />
          </AnimatedIcon>
        </motion.a>
      ))}
    </motion.div>
  );
}
