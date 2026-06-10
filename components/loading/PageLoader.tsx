"use client";

import { AnimatePresence, motion } from "framer-motion";
import { LoaderLogo } from "@/components/loading/LoaderLogo";
import { TextReveal } from "@/components/motion";
import { useLoading } from "@/context/LoadingContext";
import { useReducedMotion } from "@/context/MotionContext";
import { LOADER_COPY } from "@/lib/loading";
import { EASE } from "@/lib/motion-config";

export function PageLoader() {
  const { initialLoadComplete, isRouteLoading } = useLoading();
  const reducedMotion = useReducedMotion();

  if (reducedMotion || !initialLoadComplete) return null;

  return (
    <AnimatePresence>
      {isRouteLoading && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE.out }}
          className="pointer-events-none fixed inset-0 z-[90] flex items-start justify-center bg-background/20 pt-28 backdrop-blur-[2px] sm:pt-32"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE.out }}
            className="glass flex items-center gap-4 rounded-2xl border border-border px-5 py-4 shadow-xl shadow-primary/5"
          >
            <LoaderLogo size="sm" />
            <div>
              <p className="text-sm font-medium text-foreground">
                <TextReveal text={LOADER_COPY.loading} as="span" mode="words" />
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Just a moment
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
