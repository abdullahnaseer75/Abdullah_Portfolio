"use client";

import { useState, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import { motion, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { Container } from "@/components/shared/Container";
import { useNavbarScroll } from "@/hooks/useNavbarScroll";
import { useScrollToTopOnRoute, useNavClickHandler } from "@/hooks/useSmoothNav";
import { useReducedMotion } from "@/context/MotionContext";
import { NAVBAR } from "@/lib/navbar";
import { EASE } from "@/lib/motion-config";
import { NavbarBrand } from "./NavbarBrand";
import { NavLinks } from "./NavLinks";
import { NavbarActions } from "./NavbarActions";
import { MobileMenu } from "./MobileMenu";
import { MenuButton } from "./MenuButton";

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { scrolled, scrollY } = useNavbarScroll();
  const reducedMotion = useReducedMotion();
  const handleNavClick = useNavClickHandler();

  useScrollToTopOnRoute();

  const backdropOpacity = useTransform(
    scrollY,
    [0, NAVBAR.blurThreshold],
    [0, 1],
  );

  const accentLineOpacity = useTransform(
    scrollY,
    [0, NAVBAR.blurThreshold],
    [0, 1],
  );

  const onNavClick = useCallback(
    (href: string) => handleNavClick(href, pathname),
    [handleNavClick, pathname],
  );

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <motion.header
        initial={reducedMotion ? false : { y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE.out, delay: 0.05 }}
        className={cn(
          "fixed inset-x-0 top-0 z-50",
          scrolled && "shadow-sm shadow-black/5 dark:shadow-black/20",
        )}
      >
        <motion.div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 border-b backdrop-blur-xl",
            reducedMotion && scrolled && "border-border bg-background/80",
            reducedMotion && !scrolled && "border-transparent bg-transparent",
            !reducedMotion && "border-border/0 bg-background/80",
          )}
          style={
            reducedMotion
              ? undefined
              : { opacity: backdropOpacity }
          }
        />

        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            style={{ opacity: accentLineOpacity }}
          />
        )}

        <Container className="relative">
          <nav
            aria-label="Main navigation"
            className="flex h-16 items-center justify-between sm:h-20"
          >
            <NavbarBrand />
            <NavLinks onNavClick={onNavClick} />
            <div className="flex items-center gap-2">
              <NavbarActions />
              <MenuButton isOpen={isOpen} onClick={() => setIsOpen((prev) => !prev)} />
            </div>
          </nav>
        </Container>
      </motion.header>

      <MobileMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onNavClick={onNavClick}
      />
    </>
  );
}
