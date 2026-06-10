"use client";

import { MousePointer2, MouseOff } from "lucide-react";
import { useCursor } from "@/context/CursorContext";
import { cn } from "@/lib/utils";

interface CursorToggleProps {
  className?: string;
}

export function CursorToggle({ className }: CursorToggleProps) {
  const { enabled, hydrated, isTouchDevice, toggle } = useCursor();

  if (!hydrated || isTouchDevice) return null;

  return (
    <button
      type="button"
      onClick={toggle}
      data-cursor="hover"
      aria-label={enabled ? "Disable custom cursor" : "Enable custom cursor"}
      aria-pressed={enabled}
      title={enabled ? "Disable custom cursor" : "Enable custom cursor"}
      className={cn(
        "relative flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-300",
        enabled
          ? "border-primary/40 bg-primary/10 text-primary hover:bg-primary/15"
          : "border-border bg-muted/30 text-muted-foreground hover:border-primary/20 hover:bg-muted/50 hover:text-foreground",
        className,
      )}
    >
      {enabled ? (
        <MousePointer2 className="h-4 w-4" strokeWidth={1.75} />
      ) : (
        <MouseOff className="h-4 w-4" strokeWidth={1.75} />
      )}

      <span
        className={cn(
          "absolute -bottom-0.5 left-1/2 h-0.5 -translate-x-1/2 rounded-full transition-all duration-300",
          enabled ? "w-4 bg-primary" : "w-0 bg-transparent",
        )}
      />
    </button>
  );
}
