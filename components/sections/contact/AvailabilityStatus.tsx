"use client";

import { motion } from "framer-motion";
import { Clock, Globe } from "lucide-react";
import { AVAILABILITY } from "@/lib/contact";
import { cn } from "@/lib/utils";

export function AvailabilityStatus({ className }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "glass relative overflow-hidden rounded-2xl border border-border p-6",
        className,
      )}
    >
      <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-emerald-500/10 blur-2xl" />

      <div className="relative flex items-start gap-4">
        <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
          </span>
        </div>

        <div>
          <p className="text-sm font-semibold text-foreground">
            {AVAILABILITY.label}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {AVAILABILITY.responseTime}
          </p>
        </div>
      </div>

      <div className="relative mt-5 space-y-3 border-t border-border pt-5">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Clock className="h-4 w-4 shrink-0 text-primary" />
          {AVAILABILITY.workingHours}
        </div>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Globe className="h-4 w-4 shrink-0 text-primary" />
          {AVAILABILITY.timezone}
        </div>
      </div>
    </motion.div>
  );
}
