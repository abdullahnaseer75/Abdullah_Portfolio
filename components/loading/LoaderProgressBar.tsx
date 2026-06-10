"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface LoaderProgressBarProps {
  progress: number;
  className?: string;
  showLabel?: boolean;
}

export function LoaderProgressBar({
  progress,
  className,
  showLabel = false,
}: LoaderProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, progress));

  return (
    <div className={cn("w-full", className)}>
      {showLabel && (
        <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
          <span>Loading</span>
          <span>{Math.round(clamped)}%</span>
        </div>
      )}

      <div className="relative h-1 overflow-hidden rounded-full bg-muted/80">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-primary via-accent to-primary"
          initial={{ width: 0 }}
          animate={{ width: `${clamped}%` }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.div
          className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          animate={{ x: ["-100%", "400%"] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
          style={{ left: `${Math.max(0, clamped - 12)}%` }}
        />
      </div>
    </div>
  );
}
