/** Central motion design tokens — single source of truth for the animation system */

export const EASE = {
  out: [0.22, 1, 0.36, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
  spring: { type: "spring" as const, stiffness: 300, damping: 30 },
};

export const DURATION = {
  fast: 0.25,
  base: 0.4,
  slow: 0.65,
  page: 0.35,
} as const;

export const VIEWPORT = {
  once: true,
  margin: "-80px" as const,
  amount: 0.2 as const,
};

export const STAGGER = {
  fast: 0.05,
  base: 0.1,
  slow: 0.15,
} as const;

export const PARALLAX = {
  subtle: 40,
  medium: 80,
  strong: 120,
} as const;

export const MAGNETIC = {
  strength: 0.35,
  maxOffset: 12,
} as const;

export function getReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
