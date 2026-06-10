"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/context/MotionContext";
import { hoverLift } from "@/lib/animations";

interface HoverLiftProps {
  className?: string;
  children?: React.ReactNode;
}

export function HoverLift({ className, children }: HoverLiftProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      whileTap="tap"
      variants={hoverLift}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
