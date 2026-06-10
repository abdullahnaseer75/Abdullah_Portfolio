"use client";

import { useState, useEffect } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { NAVBAR } from "@/lib/navbar";

export function useNavbarScroll() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > NAVBAR.scrollThreshold);
  });

  useEffect(() => {
    setScrolled(window.scrollY > NAVBAR.scrollThreshold);
  }, []);

  return { scrolled, scrollY };
}
