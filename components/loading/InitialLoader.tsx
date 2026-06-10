"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LoaderLogo } from "@/components/loading/LoaderLogo";
import { LoaderProgressBar } from "@/components/loading/LoaderProgressBar";
import { TextReveal } from "@/components/motion";
import { useLoading } from "@/context/LoadingContext";
import { useReducedMotion } from "@/context/MotionContext";
import { LOADER_COPY, LOADING } from "@/lib/loading";
import { EASE } from "@/lib/motion-config";

export function InitialLoader() {
  const { initialLoadComplete, completeInitialLoad } = useLoading();
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (initialLoadComplete) {
      setVisible(false);
      return;
    }

    if (reducedMotion) {
      completeInitialLoad();
      return;
    }

    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const timeProgress = Math.min(elapsed / LOADING.minInitialDuration, 1);
      const eased = 1 - Math.pow(1 - timeProgress, 2.2);
      const docReady = document.readyState === "complete" ? 1 : 0.75;
      setProgress(Math.min(100, eased * 100 * docReady));

      if (timeProgress < 1 || document.readyState !== "complete") {
        raf = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        setTimeout(() => setVisible(false), 350);
      }
    };

    raf = requestAnimationFrame(tick);

    const onLoad = () => {
      setProgress((prev) => Math.max(prev, 92));
    };
    window.addEventListener("load", onLoad);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", onLoad);
    };
  }, [initialLoadComplete, completeInitialLoad, reducedMotion]);

  if (initialLoadComplete) return null;

  return (
    <AnimatePresence mode="wait" onExitComplete={completeInitialLoad}>
      {visible && (
        <motion.div
          key="initial-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.65, ease: EASE.out }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-background"
          aria-busy="true"
          aria-label="Loading site"
        >
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute -bottom-32 right-1/4 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE.out }}
            className="relative flex w-full max-w-sm flex-col items-center px-6"
          >
            <LoaderLogo size="lg" />

            <div className="mt-8 text-center">
              <h1 className="text-2xl font-semibold tracking-tight">
                <TextReveal text={LOADER_COPY.name} as="span" delay={0.2} />
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                <TextReveal
                  text={LOADER_COPY.role}
                  as="span"
                  delay={0.45}
                  mode="chars"
                />
              </p>
            </div>

            <div className="mt-10 w-full">
              <LoaderProgressBar progress={progress} showLabel />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-4 text-center text-xs tracking-widest uppercase text-muted-foreground"
              >
                {LOADER_COPY.preparing}
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
