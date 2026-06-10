"use client";

import Image, { type ImageProps } from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/context/MotionContext";
import { imageReveal } from "@/lib/animations";
import { VIEWPORT } from "@/lib/motion-config";

interface ImageRevealProps extends Omit<ImageProps, "ref"> {
  containerClassName?: string;
  variant?: "scale" | "slide";
}

export function ImageReveal({
  containerClassName,
  className,
  alt,
  variant = "scale",
  ...props
}: ImageRevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <div className={cn("overflow-hidden", containerClassName)}>
        <Image alt={alt} className={className} {...props} />
      </div>
    );
  }

  return (
    <motion.div
      variants={imageReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: VIEWPORT.margin }}
      className={cn("overflow-hidden", containerClassName)}
    >
      <Image alt={alt} className={cn("h-full w-full object-cover", className)} {...props} />
    </motion.div>
  );
}

interface ImagePlaceholderRevealProps {
  children: React.ReactNode;
  className?: string;
}

export function ImagePlaceholderReveal({
  children,
  className,
}: ImagePlaceholderRevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={imageReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: VIEWPORT.margin }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
