"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/context/MotionContext";

interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  tilt?: boolean;
  shine?: boolean;
}

export function InteractiveCard({
  children,
  className,
  hover = true,
  tilt = true,
  shine = true,
}: InteractiveCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const spring = { stiffness: 260, damping: 24 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), spring);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), spring);

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    if (reducedMotion || !tilt) return;
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  const enableMotion = hover && !reducedMotion;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={enableMotion && tilt ? { perspective: 900 } : undefined}
      whileHover={enableMotion ? { y: -6 } : undefined}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className={cn("group/icard relative h-full", className)}
    >
      <motion.div
        style={
          enableMotion && tilt
            ? { rotateX, rotateY, transformStyle: "preserve-3d" }
            : undefined
        }
        className={cn(
          "glass-premium relative h-full overflow-hidden rounded-2xl p-6 sm:p-8",
          hover &&
            "shadow-premium-hover transition-[border-color,box-shadow,transform] duration-500 hover:border-primary/25",
        )}
      >
        {shine && enableMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
          >
            <div className="card-shine absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/icard:opacity-100" />
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-primary/60 via-accent/40 to-transparent transition-transform duration-500 group-hover/icard:scale-x-100"
        />

        <div className="relative">{children}</div>
      </motion.div>
    </motion.div>
  );
}
