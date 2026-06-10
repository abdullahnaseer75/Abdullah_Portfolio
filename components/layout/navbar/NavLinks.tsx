"use client";

import { useRef, useState, useLayoutEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "@/lib/constants";

interface NavLinksProps {
  onNavClick: (href: string) => void;
}

export function NavLinks({ onNavClick }: NavLinksProps) {
  const pathname = usePathname();
  const containerRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, opacity: 0 });

  const activeIndex = NAV_ITEMS.findIndex((item) => item.href === pathname);
  const highlightIndex = hoveredIndex ?? activeIndex;

  useLayoutEffect(() => {
    if (highlightIndex < 0) {
      setIndicator((prev) => ({ ...prev, opacity: 0 }));
      return;
    }

    const el = itemRefs.current[highlightIndex];
    const container = containerRef.current;
    if (!el || !container) return;

    const containerRect = container.getBoundingClientRect();
    const rect = el.getBoundingClientRect();

    setIndicator({
      left: rect.left - containerRect.left,
      width: rect.width,
      opacity: 1,
    });
  }, [highlightIndex, pathname]);

  return (
    <ul
      ref={containerRef}
      className="relative hidden items-center gap-0.5 md:flex"
      onMouseLeave={() => setHoveredIndex(null)}
    >
      <motion.li
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 h-9 -translate-y-1/2 rounded-xl border border-primary/15 bg-primary/10 shadow-sm shadow-primary/5"
        animate={{
          left: indicator.left,
          width: indicator.width,
          opacity: indicator.opacity,
        }}
        transition={{ type: "spring", stiffness: 380, damping: 32 }}
      />

      {NAV_ITEMS.map((item, index) => {
        const isActive = pathname === item.href;

        return (
          <li key={item.href}>
            <Link
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              href={item.href}
              data-cursor="hover"
              aria-current={isActive ? "page" : undefined}
              onMouseEnter={() => setHoveredIndex(index)}
              onClick={() => onNavClick(item.href)}
              className={cn(
                "relative z-10 block px-4 py-2 text-sm font-medium transition-colors duration-300",
                isActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
              {isActive && (
                <motion.span
                  layoutId="navbar-active-dot"
                  className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-accent"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
