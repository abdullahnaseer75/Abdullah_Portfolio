"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, MessageCircle, Phone, X } from "lucide-react";
import { CONTACT_DETAILS } from "@/lib/contact";
import { useReducedMotion } from "@/context/MotionContext";
import { cn } from "@/lib/utils";

const QUICK_ACTIONS = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: CONTACT_DETAILS.whatsappUrl,
    icon: Phone,
    external: true,
  },
  {
    id: "email",
    label: "Email",
    href: CONTACT_DETAILS.mailtoUrl,
    icon: Mail,
    external: false,
  },
  {
    id: "contact",
    label: "Contact Form",
    href: "/contact",
    icon: MessageCircle,
    external: false,
  },
] as const;

const fabClassName = cn(
  "flex h-14 w-14 items-center justify-center rounded-full",
  "border border-primary/30 bg-background/85 text-primary shadow-lg shadow-primary/15 backdrop-blur-xl",
  "transition-colors hover:border-primary/50 hover:bg-primary/10",
);

const menuItemClassName = cn(
  "group flex items-center gap-2 rounded-full border border-border/80 bg-background/90 py-2 pl-3 pr-4",
  "text-sm font-medium text-foreground shadow-md backdrop-blur-xl",
  "transition-all hover:border-primary/30 hover:bg-primary/10 hover:text-primary",
);

export function FloatingContactButton() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;

    const handleClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        close();
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open, close]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label="Contact options"
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            className="flex flex-col items-end gap-2"
          >
            {QUICK_ACTIONS.map((action, index) => {
              const Icon = action.icon;
              const content = (
                <>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                    <Icon className="h-4 w-4" />
                  </span>
                  {action.label}
                </>
              );

              return (
                <motion.div
                  key={action.id}
                  role="none"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.2,
                    delay: reducedMotion ? 0 : index * 0.05,
                  }}
                >
                  {action.external ? (
                    <a
                      role="menuitem"
                      href={action.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={menuItemClassName}
                      onClick={close}
                    >
                      {content}
                    </a>
                  ) : action.href.startsWith("/") ? (
                    <Link
                      role="menuitem"
                      href={action.href}
                      className={menuItemClassName}
                      onClick={close}
                    >
                      {content}
                    </Link>
                  ) : (
                    <a
                      role="menuitem"
                      href={action.href}
                      className={menuItemClassName}
                      onClick={close}
                    >
                      {content}
                    </a>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative">
        {!open && !reducedMotion && (
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-ping rounded-full bg-primary/20"
          />
        )}

        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.8, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          whileHover={reducedMotion ? undefined : { scale: 1.06, y: -2 }}
          whileTap={reducedMotion ? undefined : { scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close contact menu" : "Open contact options"}
          aria-expanded={open}
          aria-haspopup="menu"
          data-cursor="hover"
          className={cn(fabClassName, "relative")}
        >
          {open ? (
            <X className="h-6 w-6" />
          ) : (
            <MessageCircle className="h-6 w-6" />
          )}
        </motion.button>
      </div>
    </div>
  );
}
