"use client";

import { motion } from "framer-motion";
import { SOCIAL_LINKS } from "@/lib/constants";
import { FOOTER } from "@/lib/footer";
import { SocialIcon } from "@/components/shared/SocialIcon";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function FooterSocial() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
    >
      <h3 className="text-sm font-semibold tracking-widest uppercase text-primary">
        {FOOTER.socialTitle}
      </h3>

      <div className="mt-5 flex flex-wrap gap-3">
        {SOCIAL_LINKS.map((link) => (
          <motion.a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            data-cursor="hover"
            variants={fadeInUp}
            whileHover={{ y: -4, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background/50 text-muted-foreground transition-colors hover:border-primary/30 hover:text-foreground"
          >
            <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 transition-opacity group-hover:opacity-100" />
            <SocialIcon
              name={link.icon as "github" | "linkedin" | "twitter"}
              className="relative z-10"
            />
          </motion.a>
        ))}
      </div>

      <ul className="mt-5 space-y-2">
        {SOCIAL_LINKS.map((link) => (
          <motion.li key={`${link.label}-text`} variants={fadeInUp}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="h-1 w-1 rounded-full bg-primary opacity-0 transition-opacity group-hover:opacity-100" />
              {link.label}
            </a>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
