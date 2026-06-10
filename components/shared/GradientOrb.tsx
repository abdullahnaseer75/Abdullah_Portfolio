"use client";

import { cn } from "@/lib/utils";

interface GradientOrbProps {
  className?: string;
  color?: "primary" | "secondary" | "accent";
  size?: "sm" | "md" | "lg";
}

const colorMap = {
  primary: "bg-primary/30",
  secondary: "bg-secondary/30",
  accent: "bg-accent/30",
};

const sizeMap = {
  sm: "h-48 w-48",
  md: "h-72 w-72",
  lg: "h-96 w-96",
};

export function GradientOrb({
  className,
  color = "primary",
  size = "md",
}: GradientOrbProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute rounded-full blur-3xl",
        colorMap[color],
        sizeMap[size],
        className,
      )}
    />
  );
}
