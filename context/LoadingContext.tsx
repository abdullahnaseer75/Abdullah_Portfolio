"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
} from "react";
import { usePathname } from "next/navigation";
import { LOADING } from "@/lib/loading";

interface LoadingContextValue {
  initialLoadComplete: boolean;
  isRouteLoading: boolean;
  routeProgress: number;
  completeInitialLoad: () => void;
  startRouteLoad: () => void;
  finishRouteLoad: () => void;
}

const LoadingContext = createContext<LoadingContextValue | null>(null);

export function LoadingProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [initialLoadComplete, setInitialLoadComplete] = useState(false);
  const [isRouteLoading, setIsRouteLoading] = useState(false);
  const [routeProgress, setRouteProgress] = useState(0);
  const progressTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const finishTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearProgressTimer = useCallback(() => {
    if (progressTimer.current) {
      clearInterval(progressTimer.current);
      progressTimer.current = null;
    }
  }, []);

  const clearFinishTimer = useCallback(() => {
    if (finishTimer.current) {
      clearTimeout(finishTimer.current);
      finishTimer.current = null;
    }
  }, []);

  const completeInitialLoad = useCallback(() => {
    setInitialLoadComplete(true);
    try {
      sessionStorage.setItem(LOADING.sessionKey, "1");
    } catch {
      /* ignore */
    }
  }, []);

  const startRouteLoad = useCallback(() => {
    clearProgressTimer();
    clearFinishTimer();
    setIsRouteLoading(true);
    setRouteProgress(8);

    progressTimer.current = setInterval(() => {
      setRouteProgress((prev) => {
        if (prev >= 88) return prev;
        const step = prev < 40 ? 6 : prev < 70 ? 3 : 1;
        return Math.min(prev + step, 88);
      });
    }, 120);
  }, [clearFinishTimer, clearProgressTimer]);

  const finishRouteLoad = useCallback(() => {
    clearProgressTimer();
    setRouteProgress(100);

    finishTimer.current = setTimeout(() => {
      setIsRouteLoading(false);
      setRouteProgress(0);
    }, LOADING.routeProgressDuration);
  }, [clearProgressTimer]);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(LOADING.sessionKey)) {
        setInitialLoadComplete(true);
      }
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const anchor = target.closest("a");

      if (!anchor || anchor.target === "_blank") return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:")) return;
      if (href.startsWith("http") && !href.startsWith(window.location.origin)) {
        return;
      }

      const path = href.startsWith("http")
        ? new URL(href).pathname
        : href.split("?")[0];

      if (path === pathname) return;

      startRouteLoad();
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [pathname, startRouteLoad]);

  useEffect(() => {
    if (isRouteLoading) {
      finishRouteLoad();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    return () => {
      clearProgressTimer();
      clearFinishTimer();
    };
  }, [clearFinishTimer, clearProgressTimer]);

  return (
    <LoadingContext.Provider
      value={{
        initialLoadComplete,
        isRouteLoading,
        routeProgress,
        completeInitialLoad,
        startRouteLoad,
        finishRouteLoad,
      }}
    >
      {children}
    </LoadingContext.Provider>
  );
}

export function useLoading() {
  const ctx = useContext(LoadingContext);
  if (!ctx) throw new Error("useLoading must be used within LoadingProvider");
  return ctx;
}
