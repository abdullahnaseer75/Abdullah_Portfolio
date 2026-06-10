"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MenuButtonProps {
  isOpen: boolean;
  onClick: () => void;
  className?: string;
}

export function MenuButton({ isOpen, onClick, className }: MenuButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
      whileTap={{ scale: 0.92 }}
      className={cn(
        "relative flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-muted/30 transition-colors hover:bg-muted/50 md:hidden",
        isOpen && "border-primary/30 bg-primary/10",
        className,
      )}
    >
      <span className="relative flex h-4 w-5 flex-col items-center justify-center">
        <motion.span
          className="absolute h-0.5 w-5 rounded-full bg-foreground"
          animate={{
            rotate: isOpen ? 45 : 0,
            y: isOpen ? 0 : -5,
          }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.span
          className="absolute h-0.5 w-5 rounded-full bg-foreground"
          animate={{ opacity: isOpen ? 0 : 1, scaleX: isOpen ? 0 : 1 }}
          transition={{ duration: 0.2 }}
        />
        <motion.span
          className="absolute h-0.5 w-5 rounded-full bg-foreground"
          animate={{
            rotate: isOpen ? -45 : 0,
            y: isOpen ? 0 : 5,
          }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        />
      </span>
    </motion.button>
  );
}
