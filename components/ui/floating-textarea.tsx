"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface FloatingTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

const FloatingTextarea = React.forwardRef<
  HTMLTextAreaElement,
  FloatingTextareaProps
>(({ className, label, error, id, disabled, ...props }, ref) => {
  const inputId = id ?? props.name;
  const [focused, setFocused] = React.useState(false);
  const [hasValue, setHasValue] = React.useState(false);

  const floated = focused || hasValue || Boolean(props.value);

  return (
    <div className="relative">
      <motion.div
        animate={{
          borderColor: error
            ? "rgba(239, 68, 68, 0.5)"
            : focused
              ? "rgba(99, 102, 241, 0.5)"
              : "rgba(255, 255, 255, 0.08)",
        }}
        className={cn(
          "relative rounded-xl border bg-muted/30 transition-shadow duration-300",
          focused && !error && "shadow-[0_0_0_3px_rgba(99,102,241,0.12)]",
          error && "shadow-[0_0_0_3px_rgba(239,68,68,0.1)]",
        )}
      >
        <textarea
          ref={ref}
          id={inputId}
          disabled={disabled}
          onFocus={(e) => {
            setFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            setHasValue(e.target.value.length > 0);
            props.onBlur?.(e);
          }}
          onChange={(e) => {
            setHasValue(e.target.value.length > 0);
            props.onChange?.(e);
          }}
          className={cn(
            "peer min-h-[140px] w-full resize-none rounded-xl bg-transparent px-4 pt-7 pb-3 text-sm text-foreground outline-none",
            "disabled:cursor-not-allowed disabled:opacity-50",
            className,
          )}
          placeholder=" "
          {...props}
        />
        <label
          htmlFor={inputId}
          className={cn(
            "pointer-events-none absolute left-4 text-muted-foreground transition-all duration-200",
            floated
              ? "top-2.5 text-[11px] font-medium tracking-wide uppercase text-primary"
              : "top-5 text-sm",
          )}
        >
          {label}
        </label>
      </motion.div>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1.5 text-xs text-red-500"
          role="alert"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
});
FloatingTextarea.displayName = "FloatingTextarea";

export { FloatingTextarea };
