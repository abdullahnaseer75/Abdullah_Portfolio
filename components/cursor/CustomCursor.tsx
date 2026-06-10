"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useCursor } from "@/context/CursorContext";
import {
  CURSOR_SELECTORS,
  CURSOR_STATE_CONFIG,
  type CursorState,
} from "@/lib/cursor";
import { cn } from "@/lib/utils";

export function CustomCursor() {
  const { enabled, hydrated } = useCursor();
  const containerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  const state = useRef<CursorState>("default");
  const visible = useRef(false);

  useEffect(() => {
    if (!enabled || !hydrated) return;

    const container = containerRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!container || !ring || !dot) return;

    gsap.set([ring, dot], { xPercent: -50, yPercent: -50, force3D: true });

    const ringX = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3.out" });
    const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power2.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power2.out" });

    function applyState(next: CursorState) {
      if (state.current === next) return;
      state.current = next;

      const config = CURSOR_STATE_CONFIG[next];

      gsap.to(ring, {
        scale: config.ringScale,
        opacity: config.ringOpacity,
        duration: 0.35,
        ease: "power3.out",
      });

      gsap.to(dot, {
        scale: config.dotScale,
        duration: 0.25,
        ease: "power3.out",
      });

      gsap.to(ring, {
        mixBlendMode: config.blendMode,
        duration: 0.3,
      });
    }

    function show() {
      if (visible.current) return;
      visible.current = true;
      gsap.to(container, { opacity: 1, duration: 0.3 });
      applyState(state.current === "hidden" ? "default" : state.current);
    }

    function hide() {
      visible.current = false;
      applyState("hidden");
      gsap.to(container, { opacity: 0, duration: 0.25 });
    }

    function resolveTarget(el: Element | null): Element | null {
      if (!el || el === document.documentElement) return null;
      if (el.closest(CURSOR_SELECTORS.hidden)) return null;

      const text = el.closest(CURSOR_SELECTORS.text);
      if (text) return text;

      const magnetic = el.closest(CURSOR_SELECTORS.magnetic);
      if (magnetic) return magnetic;

      const hover = el.closest(CURSOR_SELECTORS.hover);
      if (hover) return hover;

      return null;
    }

    function getStateForTarget(target: Element | null): CursorState {
      if (!target) return "default";
      if (target.matches(CURSOR_SELECTORS.text)) return "text";
      if (target.matches(CURSOR_SELECTORS.magnetic)) return "magnetic";
      if (target.matches(CURSOR_SELECTORS.hover)) return "hover";
      return "default";
    }

    let activeTarget: Element | null = null;

    function handleMouseMove(e: MouseEvent) {
      const target = resolveTarget(e.target as Element);
      const nextState =
        state.current === "click"
          ? "click"
          : getStateForTarget(target);

      if (target !== activeTarget) {
        activeTarget = target;
        if (state.current !== "click") applyState(nextState);
      }

      let ringXPos = e.clientX;
      let ringYPos = e.clientY;

      if (target && nextState === "magnetic") {
        const rect = target.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const pull = 0.35;
        ringXPos = e.clientX + (cx - e.clientX) * pull;
        ringYPos = e.clientY + (cy - e.clientY) * pull;
      }

      dotX(e.clientX);
      dotY(e.clientY);
      ringX(ringXPos);
      ringY(ringYPos);
    }

    function handleMouseDown() {
      applyState("click");
    }

    function handleMouseUp(e: MouseEvent) {
      const under = document.elementFromPoint(e.clientX, e.clientY);
      activeTarget = resolveTarget(under);
      applyState(getStateForTarget(activeTarget));
    }

    function handleMouseEnter() {
      show();
    }

    function handleMouseLeave() {
      hide();
    }

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.documentElement.addEventListener("mouseenter", handleMouseEnter);
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    gsap.set(container, { opacity: 0 });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.documentElement.removeEventListener("mouseenter", handleMouseEnter);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [enabled, hydrated]);

  if (!hydrated || !enabled) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] opacity-0"
    >
      <div
        ref={ringRef}
        className={cn(
          "absolute top-0 left-0 h-10 w-10 rounded-full border-2 will-change-transform",
        )}
        style={{
          mixBlendMode: "difference",
          borderColor: "var(--cursor-ring)",
        }}
      />
      <div
        ref={dotRef}
        className={cn(
          "absolute top-0 left-0 h-1.5 w-1.5 rounded-full will-change-transform",
        )}
        style={{
          mixBlendMode: "difference",
          backgroundColor: "var(--cursor-dot)",
        }}
      />
    </div>
  );
}
