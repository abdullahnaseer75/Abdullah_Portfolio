"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/context/MotionContext";
import { MAGNETIC } from "@/lib/motion-config";

interface UseMagneticEffectOptions {
  strength?: number;
  maxOffset?: number;
}

export function useMagneticEffect<T extends HTMLElement>(
  options: UseMagneticEffectOptions = {},
) {
  const ref = useRef<T>(null);
  const reducedMotion = useReducedMotion();
  const { strength = MAGNETIC.strength, maxOffset = MAGNETIC.maxOffset } =
    options;

  useEffect(() => {
    if (reducedMotion) return;

    const el = ref.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * strength;
      const dy = (e.clientY - cy) * strength;
      xTo(Math.max(-maxOffset, Math.min(maxOffset, dx)));
      yTo(Math.max(-maxOffset, Math.min(maxOffset, dy)));
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      gsap.set(el, { x: 0, y: 0 });
    };
  }, [reducedMotion, strength, maxOffset]);

  return ref;
}
