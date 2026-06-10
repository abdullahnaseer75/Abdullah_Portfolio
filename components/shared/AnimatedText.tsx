"use client";

import { TextReveal as MotionTextReveal } from "@/components/motion/TextReveal";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "p" | "span";
}

/** @deprecated Use TextReveal from @/components/motion directly */
export function AnimatedText(props: AnimatedTextProps) {
  return <MotionTextReveal {...props} className={cn(props.className)} />;
}
