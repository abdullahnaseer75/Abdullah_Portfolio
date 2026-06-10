"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import type Lenis from "lenis";
import { getReducedMotion } from "@/lib/motion-config";

interface MotionContextValue {
  reducedMotion: boolean;
  lenis: Lenis | null;
  setLenis: (instance: Lenis | null) => void;
  refreshScroll: () => void;
}

const MotionContext = createContext<MotionContextValue | null>(null);

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [lenis, setLenisInstance] = useState<Lenis | null>(null);

  useEffect(() => {
    setReducedMotion(getReducedMotion());

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    media.addEventListener("change", handler);
    return () => media.removeEventListener("change", handler);
  }, []);

  const setLenis = useCallback((instance: Lenis | null) => {
    setLenisInstance(instance);
  }, []);

  const refreshScroll = useCallback(() => {
    lenis?.resize();
  }, [lenis]);

  return (
    <MotionContext.Provider
      value={{ reducedMotion, lenis, setLenis, refreshScroll }}
    >
      {children}
    </MotionContext.Provider>
  );
}

export function useMotion() {
  const ctx = useContext(MotionContext);
  if (!ctx) throw new Error("useMotion must be used within MotionProvider");
  return ctx;
}

export function useReducedMotion(): boolean {
  const ctx = useContext(MotionContext);
  return ctx?.reducedMotion ?? false;
}
