"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeInUp } from "@/lib/animations";

interface TimelineItemProps {
  title: string;
  subtitle: string;
  period: string;
  description: string;
  isLast?: boolean;
  index?: number;
}

export function TimelineItem({
  title,
  subtitle,
  period,
  description,
  isLast = false,
  index = 0,
}: TimelineItemProps) {
  return (
    <motion.div
      variants={fadeInUp}
      className="relative grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 pb-12 last:pb-0"
    >
      {/* Timeline track */}
      <div className="relative flex flex-col items-center">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 border-primary bg-background"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
        </motion.div>
        {!isLast && (
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 + 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-4 h-full w-px origin-top bg-gradient-to-b from-primary/60 via-accent/30 to-transparent"
          />
        )}
      </div>

      {/* Content */}
      <div className="glass rounded-2xl border border-border p-6 transition-all duration-500 hover:border-primary/20 sm:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              {title}
            </h3>
            <p className="mt-0.5 text-sm font-medium text-primary">{subtitle}</p>
          </div>
          <span className="shrink-0 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground">
            {period}
          </span>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

interface TimelineProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
}

export function Timeline({ children, className, ...props }: TimelineProps) {
  return (
    <motion.div className={cn("relative", className)} {...props}>
      <div
        aria-hidden="true"
        className="absolute top-0 left-[7px] hidden h-full w-px bg-border sm:block"
      />
      {children}
    </motion.div>
  );
}
