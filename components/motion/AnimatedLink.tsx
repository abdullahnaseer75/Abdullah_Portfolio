"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/context/MotionContext";

interface AnimatedLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
  onClick?: () => void;
}

export function AnimatedLink({
  href,
  children,
  className,
  external,
  onClick,
}: AnimatedLinkProps) {
  const reducedMotion = useReducedMotion();
  const classes = cn(
    "group/alink relative inline-flex items-center text-inherit transition-colors duration-300",
    className,
  );

  const underline = reducedMotion ? null : (
    <motion.span
      aria-hidden="true"
      className="absolute -bottom-0.5 left-0 h-px w-full origin-left bg-gradient-to-r from-primary to-accent"
      initial={{ scaleX: 0 }}
      whileHover={{ scaleX: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    />
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        data-cursor="hover"
        className={classes}
      >
        {children}
        {underline}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} data-cursor="hover" className={classes}>
      {children}
      {underline}
    </Link>
  );
}

interface AnimatedUnderlineProps {
  children: React.ReactNode;
  className?: string;
  active?: boolean;
}

export function AnimatedUnderline({
  children,
  className,
  active = false,
}: AnimatedUnderlineProps) {
  return (
    <span className={cn("group/underline relative inline-flex", className)}>
      {children}
      <span
        className={cn(
          "absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-primary to-accent transition-transform duration-300 ease-out group-hover/underline:scale-x-100",
          active && "scale-x-100",
        )}
      />
    </span>
  );
}
