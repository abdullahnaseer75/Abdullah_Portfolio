"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "@/lib/constants";
import { InteractiveButton } from "@/components/motion";
import { CursorToggle } from "@/components/cursor/CursorToggle";
import { ThemeToggleRow } from "@/components/theme/ThemeToggle";
import { Container } from "@/components/shared/Container";
import { EASE, STAGGER } from "@/lib/motion-config";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavClick: (href: string) => void;
}

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const panelVariants = {
  hidden: { opacity: 0, y: -12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: EASE.out },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.25, ease: EASE.inOut },
  },
};

const linkVariants = {
  hidden: { opacity: 0, x: -24 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.08 + i * STAGGER.fast,
      duration: 0.45,
      ease: EASE.out,
    },
  }),
  exit: (i: number) => ({
    opacity: 0,
    x: -16,
    transition: { delay: i * 0.02, duration: 0.2 },
  }),
};

export function MobileMenu({ isOpen, onClose, onNavClick }: MobileMenuProps) {
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="backdrop"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-background/40 backdrop-blur-sm md:hidden"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            key="panel"
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-x-0 top-16 z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-background/90 backdrop-blur-2xl sm:top-20 md:hidden"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

            <Container className="py-8">
              <nav aria-label="Mobile navigation">
                <ul className="flex flex-col gap-1">
                  {NAV_ITEMS.map((item, index) => {
                    const isActive = pathname === item.href;

                    return (
                      <motion.li
                        key={item.href}
                        custom={index}
                        variants={linkVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                      >
                        <Link
                          href={item.href}
                          aria-current={isActive ? "page" : undefined}
                          onClick={() => {
                            onNavClick(item.href);
                            onClose();
                          }}
                          className={cn(
                            "group flex items-center justify-between rounded-2xl px-4 py-4 text-lg font-medium transition-all duration-300",
                            isActive
                              ? "bg-primary/10 text-foreground ring-1 ring-primary/20"
                              : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                          )}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className={cn(
                                "h-1.5 w-1.5 rounded-full transition-all duration-300",
                                isActive
                                  ? "scale-100 bg-gradient-to-r from-primary to-accent"
                                  : "scale-0 bg-primary group-hover:scale-100",
                              )}
                            />
                            {item.label}
                          </span>
                          <ArrowUpRight
                            className={cn(
                              "h-4 w-4 transition-all duration-300",
                              isActive
                                ? "text-primary opacity-100"
                                : "opacity-0 group-hover:opacity-60",
                            )}
                          />
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.4, ease: EASE.out }}
              >
                <InteractiveButton asChild className="mt-8 w-full gap-2" size="lg" magnetic>
                  <Link href="/contact" onClick={onClose}>
                    Let&apos;s Talk
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </InteractiveButton>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.4, ease: EASE.out }}
                className="mt-6 space-y-4"
              >
                <div className="rounded-2xl border border-border bg-muted/20 px-4 py-4">
                  <ThemeToggleRow />
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-border bg-muted/20 px-4 py-4">
                  <span className="text-sm text-muted-foreground">Custom cursor</span>
                  <CursorToggle />
                </div>
              </motion.div>
            </Container>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
