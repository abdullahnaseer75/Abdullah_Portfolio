"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/context/MotionContext";

interface UseGsapFadeInOptions {
  delay?: number;
  y?: number;
  duration?: number;
  start?: string;
}

export function useGsapFadeIn<T extends HTMLElement>(
  options: UseGsapFadeInOptions = {},
) {
  const ref = useRef<T>(null);
  const reducedMotion = useReducedMotion();
  const {
    delay = 0,
    y = 40,
    duration = 0.8,
    start = "top 85%",
  } = options;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (reducedMotion) {
      gsap.set(element, { opacity: 1, y: 0 });
      return;
    }

    const tween = gsap.fromTo(
      element,
      { opacity: 0, y },
      {
        opacity: 1,
        y: 0,
        duration,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start,
          once: true,
          toggleActions: "play none none none",
        },
      },
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [delay, y, duration, start, reducedMotion]);

  return ref;
}
