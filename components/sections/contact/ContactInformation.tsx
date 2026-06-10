"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Timer, User } from "lucide-react";
import { CONTACT_INFO } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const iconMap = {
  name: User,
  email: Mail,
  whatsapp: Phone,
  response: Timer,
} as const;

export function ContactInformation({ className }: { className?: string }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className={cn("space-y-3", className)}
    >
      <h3 className="mb-4 text-sm font-semibold tracking-widest uppercase text-primary">
        Contact Information
      </h3>

      <ul className="space-y-3">
        {CONTACT_INFO.map((item) => {
          const Icon = iconMap[item.id as keyof typeof iconMap];
          const content = (
            <motion.div
              variants={fadeInUp}
              whileHover={{ x: 4 }}
              className="group flex items-center gap-4 rounded-xl border border-border bg-muted/20 p-4 transition-all duration-300 hover:border-primary/20 hover:bg-muted/40"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background/50 text-primary transition-colors group-hover:border-primary/30 group-hover:bg-primary/10">
                <Icon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {item.label}
                </p>
                <p className="mt-0.5 text-sm font-medium text-foreground break-all">
                  {item.value}
                </p>
              </div>
            </motion.div>
          );

          return (
            <li key={item.id}>
              {"href" in item && item.href ? (
                <a
                  href={item.href}
                  className="block"
                  target={item.id === "whatsapp" ? "_blank" : undefined}
                  rel={item.id === "whatsapp" ? "noopener noreferrer" : undefined}
                >
                  {content}
                </a>
              ) : (
                content
              )}
            </li>
          );
        })}
      </ul>
    </motion.div>
  );
}
