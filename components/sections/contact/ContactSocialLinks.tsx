"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/constants";
import { SocialIcon } from "@/components/shared/SocialIcon";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function ContactSocialLinks({ className }: { className?: string }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={cn(className)}
    >
      <h3 className="mb-4 text-sm font-semibold tracking-widest uppercase text-primary">
        Connect With Me
      </h3>

      <div className="flex flex-col gap-2">
        {SOCIAL_LINKS.map((link) => (
          <motion.a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            variants={fadeInUp}
            whileHover={{ x: 4 }}
            className="group flex items-center justify-between rounded-xl border border-border bg-muted/20 px-4 py-3 transition-all duration-300 hover:border-primary/20 hover:bg-muted/40"
          >
            <span className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background/50 text-muted-foreground transition-colors group-hover:border-primary/30 group-hover:text-foreground">
                <SocialIcon
                  name={link.icon as "github" | "linkedin" | "twitter"}
                />
              </span>
              <span className="text-sm font-medium text-foreground">
                {link.label}
              </span>
            </span>
            <ExternalLink className="h-3.5 w-3.5 text-muted-foreground opacity-0 transition-all group-hover:opacity-100 group-hover:text-primary" />
          </motion.a>
        ))}
      </div>
    </motion.div>
  );
}
