"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/context/MotionContext";
import { PARALLAX } from "@/lib/motion-config";

interface ParallaxProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
  direction?: "up" | "down";
}

export function Parallax({
  children,
  speed = PARALLAX.subtle,
  className,
  direction = "up",
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const multiplier = direction === "up" ? -1 : 1;
  const y = useTransform(scrollYProgress, [0, 1], [speed * multiplier, speed * multiplier * -1]);

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={cn("relative", className)}>
      <motion.div style={{ y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

interface ParallaxLayerProps {
  children: React.ReactNode;
  className?: string;
  depth?: "near" | "mid" | "far";
}

const depthSpeed = { near: PARALLAX.strong, mid: PARALLAX.medium, far: PARALLAX.subtle };

export function ParallaxLayer({
  children,
  className,
  depth = "mid",
}: ParallaxLayerProps) {
  return (
    <Parallax speed={depthSpeed[depth]} className={className}>
      {children}
    </Parallax>
  );
}
