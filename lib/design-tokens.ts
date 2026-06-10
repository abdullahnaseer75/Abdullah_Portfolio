/** Design tokens — spacing, typography, and layout constants */

export const SECTION = {
  padding: "py-20 sm:py-28 lg:py-32",
  paddingSm: "py-16 sm:py-24",
  scrollMargin: "scroll-mt-20 sm:scroll-mt-24",
} as const;

export const TYPOGRAPHY = {
  display: "text-display",
  h1: "text-h1",
  h2: "text-h2",
  h3: "text-h3",
  body: "text-body",
  bodyLg: "text-body-lg",
  eyebrow: "text-eyebrow",
  caption: "text-caption",
} as const;

export const SURFACE = {
  glass: "glass-premium",
  card: "surface-card",
  elevated: "shadow-premium",
} as const;
