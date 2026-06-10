"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  label: string;
  value: number;
  className?: string;
  delay?: number;
}

export function ProgressBar({
  label,
  value,
  className,
  delay = 0,
}: ProgressBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  useEffect(() => {
    if (!isInView || !barRef.current) return;

    gsap.fromTo(
      barRef.current,
      { width: "0%" },
      {
        width: `${value}%`,
        duration: 1.4,
        delay,
        ease: "power3.out",
      },
    );
  }, [isInView, value, delay]);

  return (
    <div ref={ref} className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-foreground">{label}</span>
        <span className="tabular-nums text-muted-foreground">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <div
          ref={barRef}
          className="h-full w-0 rounded-full bg-gradient-to-r from-primary to-accent"
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${label} proficiency`}
        />
      </div>
    </div>
  );
}
