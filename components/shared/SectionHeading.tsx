"use client";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion";
import { TYPOGRAPHY } from "@/lib/design-tokens";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      variant="fadeBlur"
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            TYPOGRAPHY.eyebrow,
            "group/eyebrow relative mb-4 inline-flex text-primary",
            align === "center" && "mx-auto",
          )}
        >
          <span className="relative">
            {eyebrow}
            <span
              aria-hidden="true"
              className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-50 bg-gradient-to-r from-primary to-accent transition-transform duration-500 group-hover/eyebrow:scale-x-100"
            />
          </span>
        </p>
      )}
      <h2 className={cn(TYPOGRAPHY.h2, "text-foreground")}>{title}</h2>
      {description && (
        <p className={cn(TYPOGRAPHY.bodyLg, "mt-4 text-muted-foreground")}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
