"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { CURSOR_STORAGE_KEY } from "@/lib/cursor";

interface CursorContextValue {
  enabled: boolean;
  hydrated: boolean;
  isTouchDevice: boolean;
  toggle: () => void;
  enable: () => void;
  disable: () => void;
}

const CursorContext = createContext<CursorContextValue | null>(null);

function readStoredPreference(): boolean {
  if (typeof window === "undefined") return true;
  const stored = localStorage.getItem(CURSOR_STORAGE_KEY);
  return stored === null ? true : stored === "true";
}

export function CursorProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(true);
  const [hydrated, setHydrated] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const touch = window.matchMedia("(pointer: coarse)").matches;
    setIsTouchDevice(touch);

    if (touch) {
      setEnabled(false);
    } else {
      setEnabled(readStoredPreference());
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    document.documentElement.classList.toggle(
      "custom-cursor-active",
      enabled && !isTouchDevice,
    );

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [enabled, hydrated, isTouchDevice]);

  const persist = useCallback((value: boolean) => {
    localStorage.setItem(CURSOR_STORAGE_KEY, String(value));
    setEnabled(value);
  }, []);

  const toggle = useCallback(() => {
    persist(!enabled);
  }, [enabled, persist]);

  const enable = useCallback(() => persist(true), [persist]);
  const disable = useCallback(() => persist(false), [persist]);

  return (
    <CursorContext.Provider
      value={{ enabled: enabled && !isTouchDevice, hydrated, isTouchDevice, toggle, enable, disable }}
    >
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  const context = useContext(CursorContext);
  if (!context) {
    throw new Error("useCursor must be used within CursorProvider");
  }
  return context;
}
