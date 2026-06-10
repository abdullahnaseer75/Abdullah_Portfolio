"use client";

import { Monitor } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";
import { ThemeIcon } from "@/components/theme/ThemeIcon";
import { cn } from "@/lib/utils";
import type { ThemePreference } from "@/lib/theme";

interface ThemeToggleProps {
  className?: string;
  showSystemOption?: boolean;
}

export function ThemeToggle({
  className,
  showSystemOption = false,
}: ThemeToggleProps) {
  const { resolvedTheme, preference, hydrated, toggleTheme, setTheme } =
    useTheme();

  if (!hydrated) {
    return (
      <div
        className={cn(
          "h-10 w-10 rounded-xl border border-border bg-muted/30",
          className,
        )}
        aria-hidden="true"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {showSystemOption && (
        <button
          type="button"
          onClick={() => setTheme("system")}
          data-cursor="hover"
          aria-label="Use system theme"
          aria-pressed={preference === "system"}
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-300",
            preference === "system"
              ? "border-primary/40 bg-primary/10 text-primary"
              : "border-border bg-muted/30 text-muted-foreground hover:border-border hover:bg-muted/50 hover:text-foreground",
          )}
        >
          <Monitor className="h-4 w-4" strokeWidth={1.75} />
        </button>
      )}

      <motion.button
        type="button"
        onClick={toggleTheme}
        data-cursor="hover"
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        aria-pressed={isDark}
        whileTap={{ scale: 0.92 }}
        className={cn(
          "relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border transition-colors duration-300",
          isDark
            ? "border-border bg-muted/30 text-amber-300 hover:bg-muted/50"
            : "border-border bg-muted/30 text-indigo-600 hover:bg-muted/50",
        )}
      >
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10"
          initial={false}
          animate={{ opacity: isDark ? 0 : 1 }}
          transition={{ duration: 0.4 }}
        />
        <ThemeIcon isDark={isDark} />
      </motion.button>
    </div>
  );
}

export function ThemeToggleRow() {
  const { preference, setTheme } = useTheme();

  const options: { value: ThemePreference; label: string }[] = [
    { value: "light", label: "Light" },
    { value: "dark", label: "Dark" },
    { value: "system", label: "System" },
  ];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">Theme</span>
        <ThemeToggle />
      </div>
      <div className="flex gap-1 rounded-xl border border-border bg-muted/30 p-1">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => setTheme(option.value)}
            className={cn(
              "flex-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-300",
              preference === option.value
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
