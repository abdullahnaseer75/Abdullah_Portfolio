"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { NAV_ITEMS } from "@/lib/constants";
import { FOOTER } from "@/lib/footer";
import { cn } from "@/lib/utils";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { AnimatedUnderline } from "@/components/motion";

export function FooterQuickLinks() {
  const pathname = usePathname();

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
    >
      <h3 className="text-sm font-semibold tracking-widest uppercase text-primary">
        {FOOTER.quickLinksTitle}
      </h3>

      <ul className="mt-5 space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;

          return (
            <motion.li key={item.href} variants={fadeInUp}>
              <Link
                href={item.href}
                data-cursor="hover"
                className={cn(
                  "group flex items-center gap-2 rounded-lg py-2 text-sm transition-all duration-350",
                  isActive
                    ? "font-medium text-foreground"
                    : "text-muted-foreground hover:translate-x-1 hover:text-foreground",
                )}
              >
                <span
                  className={cn(
                    "h-px w-0 bg-gradient-to-r from-primary to-accent transition-all duration-350 group-hover:w-3",
                    isActive && "w-3",
                  )}
                />
                <AnimatedUnderline active={isActive}>{item.label}</AnimatedUnderline>
                <ArrowUpRight className="h-3 w-3 opacity-0 transition-all duration-350 group-hover:opacity-60" />
              </Link>
            </motion.li>
          );
        })}
      </ul>
    </motion.div>
  );
}
