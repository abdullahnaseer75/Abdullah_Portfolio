"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/context/MotionContext";

type IconAnimation = "bounce" | "rotate" | "pulse" | "slide";

interface AnimatedIconProps {
  children: React.ReactNode;
  className?: string;
  variant?: IconAnimation;
}

const variants = {
  bounce: {
    rest: { y: 0, scale: 1 },
    hover: { y: -3, scale: 1.12 },
    tap: { scale: 0.92 },
  },
  rotate: {
    rest: { rotate: 0, scale: 1 },
    hover: { rotate: 12, scale: 1.08 },
    tap: { scale: 0.92 },
  },
  pulse: {
    rest: { scale: 1 },
    hover: { scale: 1.15 },
    tap: { scale: 0.9 },
  },
  slide: {
    rest: { x: 0, scale: 1 },
    hover: { x: 3, scale: 1.05 },
    tap: { scale: 0.95 },
  },
};

export function AnimatedIcon({
  children,
  className,
  variant = "bounce",
}: AnimatedIconProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <span className={cn("inline-flex", className)}>{children}</span>;
  }

  return (
    <motion.span
      initial="rest"
      whileHover="hover"
      whileTap="tap"
      variants={variants[variant]}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className={cn("inline-flex items-center justify-center", className)}
    >
      {children}
    </motion.span>
  );
}
