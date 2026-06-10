"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Timer } from "lucide-react";
import { FOOTER, FOOTER_CONTACT } from "@/lib/footer";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const iconMap = {
  email: Mail,
  whatsapp: Phone,
  response: Timer,
} as const;

export function FooterContact() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
    >
      <h3 className="text-sm font-semibold tracking-widest uppercase text-primary">
        {FOOTER.contactTitle}
      </h3>

      <ul className="mt-5 space-y-3">
        {FOOTER_CONTACT.map((item) => {
          const Icon = iconMap[item.id as keyof typeof iconMap];
          const content = (
            <motion.div
              variants={fadeInUp}
              whileHover={{ x: 4 }}
              className="group flex items-start gap-3 rounded-xl border border-transparent p-2 transition-all duration-300 hover:border-border hover:bg-muted/30"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background/50 text-primary transition-colors group-hover:border-primary/25 group-hover:bg-primary/10">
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
