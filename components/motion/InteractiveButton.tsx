"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/context/MotionContext";
import { useRipple } from "@/hooks/useRipple";
import { Magnetic } from "@/components/motion/Magnetic";
import { buttonVariants, type ButtonProps } from "@/components/ui/button";

interface InteractiveButtonProps extends ButtonProps {
  magnetic?: boolean;
  magneticStrength?: number;
  ripple?: boolean;
}

function ButtonContent({
  children,
  ripples,
  ripple,
  reducedMotion,
}: {
  children: React.ReactNode;
  ripples: ReturnType<typeof useRipple>["ripples"];
  ripple: boolean;
  reducedMotion: boolean;
}) {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/btn:opacity-100"
      >
        <span className="btn-shine absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </span>
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
      {ripple &&
        !reducedMotion &&
        ripples.map((item) => (
          <span
            key={item.id}
            aria-hidden="true"
            className="ripple-wave pointer-events-none absolute z-0 rounded-full bg-white/20"
            style={{
              left: item.x,
              top: item.y,
              width: item.size,
              height: item.size,
            }}
          />
        ))}
    </>
  );
}

const InteractiveButton = React.forwardRef<HTMLButtonElement, InteractiveButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      magnetic = false,
      magneticStrength,
      ripple = true,
      children,
      onPointerDown,
      ...props
    },
    ref,
  ) => {
    const reducedMotion = useReducedMotion();
    const { ripples, createRipple } = useRipple();

    const classes = cn(
      buttonVariants({ variant, size }),
      "group/btn relative overflow-hidden",
      className,
    );

    const handlePointerDown = (event: React.PointerEvent<HTMLElement>) => {
      if (ripple && !reducedMotion) createRipple(event);
      onPointerDown?.(event as React.PointerEvent<HTMLButtonElement>);
    };

    const content = (
      <ButtonContent
        ripples={ripples}
        ripple={ripple}
        reducedMotion={reducedMotion}
      >
        {children}
      </ButtonContent>
    );

    let inner: React.ReactNode;

    if (asChild) {
      inner = (
        <Slot
          className={classes}
          onPointerDown={handlePointerDown}
          {...props}
        >
          {content}
        </Slot>
      );
    } else {
      inner = (
        <button
          ref={ref}
          className={classes}
          onPointerDown={handlePointerDown}
          {...props}
        >
          {content}
        </button>
      );
    }

    if (magnetic && !reducedMotion) {
      return (
        <Magnetic strength={magneticStrength} className="inline-flex">
          {inner}
        </Magnetic>
      );
    }

    return inner;
  },
);
InteractiveButton.displayName = "InteractiveButton";

export { InteractiveButton };
