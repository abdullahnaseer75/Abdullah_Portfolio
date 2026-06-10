"use client";

import { cn } from "@/lib/utils";
import { useMagneticEffect } from "@/hooks/useMagneticEffect";

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  as?: "div" | "span";
}

export function Magnetic({
  children,
  className,
  strength,
  as: Tag = "div",
}: MagneticProps) {
  const ref = useMagneticEffect<HTMLDivElement>({ strength });

  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement>} className={cn("inline-block", className)}>
      {children}
    </Tag>
  );
}
