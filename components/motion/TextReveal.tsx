"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/context/MotionContext";
import { EASE, DURATION } from "@/lib/motion-config";

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  mode?: "words" | "chars";
}

export function TextReveal({
  text,
  className,
  delay = 0,
  as: Component = "span",
  mode = "words",
}: TextRevealProps) {
  const reducedMotion = useReducedMotion();
  const units = mode === "words" ? text.split(" ") : text.split("");

  if (reducedMotion) {
    return <Component className={className}>{text}</Component>;
  }

  return (
    <Component className={cn("inline-flex flex-wrap gap-x-[0.25em]", className)}>
      {units.map((unit, index) => (
        <motion.span
          key={`${unit}-${index}`}
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: DURATION.base,
            delay: delay + index * (mode === "words" ? 0.06 : 0.02),
            ease: EASE.out,
          }}
          className="inline-block"
        >
          {unit}
          {mode === "words" && index < units.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </Component>
  );
}
