"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/context/MotionContext";
import { ProfileImage } from "@/components/shared/ProfileImage";

interface LoaderLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  animate?: boolean;
}

const sizes = {
  sm: "h-10 w-10",
  md: "h-14 w-14",
  lg: "h-20 w-20",
};

export function LoaderLogo({
  size = "md",
  className,
  animate = true,
}: LoaderLogoProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className={cn("relative", className)}>
      {animate && !reducedMotion && (
        <>
          <motion.span
            className="absolute inset-0 rounded-full bg-primary/20 blur-xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.span
            className="absolute inset-0 rounded-full border border-primary/20"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />
        </>
      )}

      <motion.span
        initial={animate && !reducedMotion ? { scale: 0, rotate: -180 } : false}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
        className={cn(
          "relative block overflow-hidden rounded-full border border-primary/20 shadow-xl shadow-primary/25 ring-1 ring-white/10",
          sizes[size],
        )}
      >
        <ProfileImage
          size={size === "lg" ? "xl" : size === "md" ? "lg" : "md"}
          shape="circle"
          className="h-full w-full"
        />
      </motion.span>
    </div>
  );
}
