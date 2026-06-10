export const INTERACTIONS = {
  duration: {
    fast: 0.25,
    base: 0.35,
    slow: 0.5,
  },
  ease: [0.22, 1, 0.36, 1] as const,
  rippleDuration: 650,
  magneticStrength: 0.3,
} as const;

export const interactiveClasses = {
  smooth: "transition-all duration-350 ease-out",
  link: "interactive-link",
  card: "interactive-card",
  button: "interactive-button",
  icon: "interactive-icon",
} as const;
