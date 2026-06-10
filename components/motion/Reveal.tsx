"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/context/MotionContext";
import {
  fadeInUp,
  fadeIn,
  fadeInBlur,
  slideInLeft,
  slideInRight,
  scaleIn,
} from "@/lib/animations";
import { VIEWPORT } from "@/lib/motion-config";

type RevealVariant = "fadeUp" | "fade" | "fadeBlur" | "slideLeft" | "slideRight" | "scale";

const variantMap: Record<RevealVariant, Variants> = {
  fadeUp: fadeInUp,
  fade: fadeIn,
  fadeBlur: fadeInBlur,
  slideLeft: slideInLeft,
  slideRight: slideInRight,
  scale: scaleIn,
};

interface RevealProps {
  variant?: RevealVariant;
  delay?: number;
  once?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function Reveal({
  variant = "fadeUp",
  delay = 0,
  once = true,
  className,
  children,
}: RevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={variantMap[variant]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: VIEWPORT.margin, amount: VIEWPORT.amount }}
      transition={{ delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
