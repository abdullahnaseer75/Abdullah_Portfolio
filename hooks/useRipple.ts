"use client";

import { useCallback, useState } from "react";
import { INTERACTIONS } from "@/lib/interactions";

export interface RippleItem {
  id: string;
  x: number;
  y: number;
  size: number;
}

export function useRipple() {
  const [ripples, setRipples] = useState<RippleItem[]>([]);

  const createRipple = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      const element = event.currentTarget;
      const rect = element.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2.2;
      const x = event.clientX - rect.left - size / 2;
      const y = event.clientY - rect.top - size / 2;
      const id = `${Date.now()}-${Math.random()}`;

      setRipples((prev) => [...prev, { id, x, y, size }]);

      setTimeout(() => {
        setRipples((prev) => prev.filter((ripple) => ripple.id !== id));
      }, INTERACTIONS.rippleDuration);
    },
    [],
  );

  return { ripples, createRipple };
}
