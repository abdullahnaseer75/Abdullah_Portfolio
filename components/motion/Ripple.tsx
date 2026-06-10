"use client";

import { cn } from "@/lib/utils";
import { useRipple } from "@/hooks/useRipple";
import { useReducedMotion } from "@/context/MotionContext";

interface RippleProps {
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}

export function Ripple({ children, className, disabled }: RippleProps) {
  const { ripples, createRipple } = useRipple();
  const reducedMotion = useReducedMotion();

  return (
    <span
      className={cn("relative overflow-hidden", className)}
      onPointerDown={
        disabled || reducedMotion
          ? undefined
          : (event) => {
              createRipple(event);
            }
      }
    >
      {children}
      {!reducedMotion &&
        ripples.map((ripple) => (
          <span
            key={ripple.id}
            className="ripple-wave pointer-events-none absolute rounded-full bg-white/25"
            style={{
              left: ripple.x,
              top: ripple.y,
              width: ripple.size,
              height: ripple.size,
            }}
          />
        ))}
    </span>
  );
}
