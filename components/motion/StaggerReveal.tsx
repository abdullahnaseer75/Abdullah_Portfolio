"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/context/MotionContext";
import { staggerContainer, staggerContainerFast } from "@/lib/animations";
import { VIEWPORT } from "@/lib/motion-config";

interface StaggerRevealProps {
  fast?: boolean;
  once?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function StaggerReveal({
  fast = false,
  once = true,
  className,
  children,
}: StaggerRevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={fast ? staggerContainerFast : staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: VIEWPORT.margin, amount: VIEWPORT.amount }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
