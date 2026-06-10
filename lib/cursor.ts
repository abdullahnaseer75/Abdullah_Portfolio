export const CURSOR_STORAGE_KEY = "custom-cursor-enabled";

export const CURSOR_SELECTORS = {
  magnetic: '[data-cursor="magnetic"], button, a, [role="button"]',
  text: 'input, textarea, select, [contenteditable="true"], [data-cursor="text"]',
  hover: '[data-cursor="hover"]',
  hidden: '[data-cursor="hidden"]',
} as const;

export type CursorState =
  | "default"
  | "hover"
  | "magnetic"
  | "text"
  | "click"
  | "hidden";

export const CURSOR_STATE_CONFIG: Record<
  CursorState,
  {
    ringScale: number;
    dotScale: number;
    ringOpacity: number;
    blendMode: string;
  }
> = {
  default: {
    ringScale: 1,
    dotScale: 1,
    ringOpacity: 1,
    blendMode: "difference",
  },
  hover: {
    ringScale: 1.6,
    dotScale: 0.5,
    ringOpacity: 0.8,
    blendMode: "difference",
  },
  magnetic: {
    ringScale: 2,
    dotScale: 0,
    ringOpacity: 0.6,
    blendMode: "exclusion",
  },
  text: {
    ringScale: 0.4,
    dotScale: 1.2,
    ringOpacity: 0.5,
    blendMode: "normal",
  },
  click: {
    ringScale: 0.85,
    dotScale: 1.3,
    ringOpacity: 1,
    blendMode: "difference",
  },
  hidden: {
    ringScale: 0,
    dotScale: 0,
    ringOpacity: 0,
    blendMode: "difference",
  },
};
