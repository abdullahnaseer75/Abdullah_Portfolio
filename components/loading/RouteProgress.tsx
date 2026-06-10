"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLoading } from "@/context/LoadingContext";
import { useReducedMotion } from "@/context/MotionContext";
import { EASE } from "@/lib/motion-config";

export function RouteProgress() {
  const { initialLoadComplete, isRouteLoading, routeProgress } = useLoading();
  const reducedMotion = useReducedMotion();

  if (reducedMotion || !initialLoadComplete) return null;

  return (
    <AnimatePresence>
      {(isRouteLoading || routeProgress > 0) && (
        <motion.div
          key="route-progress"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-x-0 top-0 z-[102] h-[2px] overflow-hidden bg-transparent"
          aria-hidden="true"
        >
          <motion.div
            className="h-full origin-left bg-gradient-to-r from-primary via-accent to-primary shadow-[0_0_12px_rgba(99,102,241,0.45)]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: routeProgress / 100 }}
            exit={{ scaleX: 1, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE.out }}
            style={{ width: "100%" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
