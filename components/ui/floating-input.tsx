"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface FloatingInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const FloatingInput = React.forwardRef<HTMLInputElement, FloatingInputProps>(
  ({ className, label, error, id, disabled, ...props }, ref) => {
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
                : "rgba(var(--border-rgb, 255 255 255), 0.1)",
          }}
          className={cn(
            "relative rounded-xl border bg-muted/30 transition-shadow duration-300",
            focused && !error && "shadow-[0_0_0_3px_rgba(99,102,241,0.12)]",
            error && "shadow-[0_0_0_3px_rgba(239,68,68,0.1)]",
          )}
        >
          <input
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
              "peer h-14 w-full rounded-xl bg-transparent px-4 pt-5 pb-2 text-sm text-foreground outline-none",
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
                ? "top-2 text-[11px] font-medium tracking-wide uppercase text-primary"
                : "top-1/2 -translate-y-1/2 text-sm",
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
  },
);
FloatingInput.displayName = "FloatingInput";

export { FloatingInput };
