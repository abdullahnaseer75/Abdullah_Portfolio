"use client";

import { useCallback, useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useMotion, useReducedMotion } from "@/context/MotionContext";
import { cn } from "@/lib/utils";

export function ScrollToTopButton() {
  const { lenis } = useMotion();
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setVisible(latest > 400);
  });

  useEffect(() => {
    setVisible(window.scrollY > 400);
  }, []);

  const scrollToTop = useCallback(() => {
    if (lenis) {
      lenis.scrollTo(0, { duration: reducedMotion ? 0 : 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
    }
  }, [lenis, reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.8, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 16 }}
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          onClick={scrollToTop}
          aria-label="Scroll to top"
          data-cursor="hover"
          className={cn(
            "fixed bottom-[5.75rem] right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full",
            "border border-primary/25 bg-background/80 text-foreground shadow-lg shadow-primary/10 backdrop-blur-xl",
            "transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary",
          )}
        >
          <ArrowUp className="h-5 w-5" />
          <span className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 opacity-0 transition-opacity hover:opacity-100" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
