"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ProfileImage } from "@/components/shared/ProfileImage";
import { cn } from "@/lib/utils";

interface HeroProfileProps {
  className?: string;
}

export function HeroProfile({ className }: HeroProfileProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 20 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), springConfig);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={cn("relative w-full", className)}
      style={{ perspective: 1000 }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute -inset-4 rounded-[2rem] border border-dashed border-primary/20"
        aria-hidden="true"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/30 via-accent/20 to-transparent blur-2xl"
      />

      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-full"
      >
        <div className="glass-premium relative w-full overflow-hidden rounded-3xl p-1.5 shadow-2xl shadow-primary/10">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.25rem] bg-muted/30">
            <ProfileImage size="hero" variant="full" priority />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent"
            />
            <div className="animate-shimmer pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-foreground/[0.03] to-transparent" />
          </div>
        </div>

        <motion.div
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-3 -right-3 glass rounded-xl border border-border px-3 py-1.5 text-xs font-medium shadow-lg sm:-top-4 sm:-right-4 sm:px-4 sm:py-2"
          style={{ transform: "translateZ(40px)" }}
        >
          <span className="text-emerald-400" aria-hidden="true">
            ●
          </span>{" "}
          Open to work
        </motion.div>

        <motion.div
          animate={{ y: [4, -4, 4] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -bottom-3 -left-3 glass rounded-xl border border-border px-3 py-1.5 text-xs font-medium shadow-lg sm:-bottom-4 sm:-left-4 sm:px-4 sm:py-2"
          style={{ transform: "translateZ(30px)" }}
        >
          5+ Years Exp.
        </motion.div>

        <motion.div
          animate={{ y: [-3, 3, -3] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute top-1/2 -right-6 hidden rounded-lg border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-mono text-primary backdrop-blur-sm lg:block"
          style={{ transform: "translateZ(50px)" }}
        >
          {"<Dev />"}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
