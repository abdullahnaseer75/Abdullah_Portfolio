"use client";

import { useCallback, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useMotion } from "@/context/MotionContext";

export function useScrollToTopOnRoute() {
  const { lenis } = useMotion();
  const pathname = usePathname();

  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 0 });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, lenis]);
}

export function useNavClickHandler() {
  const { lenis } = useMotion();

  return useCallback(
    (href: string, currentPath: string) => {
      if (href !== currentPath) return;

      if (lenis) {
        lenis.scrollTo(0, { duration: 1.1 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [lenis],
  );
}
