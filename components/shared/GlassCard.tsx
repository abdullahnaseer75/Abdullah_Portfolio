"use client";

import { InteractiveCard } from "@/components/motion/InteractiveCard";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  tilt?: boolean;
  shine?: boolean;
}

export function GlassCard({
  children,
  className,
  hover = true,
  tilt = true,
  shine = true,
}: GlassCardProps) {
  return (
    <InteractiveCard
      hover={hover}
      tilt={tilt}
      shine={shine}
      className={cn(className)}
    >
      {children}
    </InteractiveCard>
  );
}
