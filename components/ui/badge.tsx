import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "interactive-pill inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-medium transition-all duration-350 hover:-translate-y-0.5 hover:shadow-sm active:translate-y-0 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary/10 text-primary hover:bg-primary/15 hover:shadow-primary/10",
        secondary:
          "border-border/50 bg-muted/50 text-muted-foreground hover:bg-muted hover:border-primary/20",
        outline:
          "border-border text-foreground hover:border-primary/30 hover:bg-primary/5",
        success:
          "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 hover:shadow-emerald-500/10 dark:text-emerald-400",
        warning:
          "border-amber-500/30 bg-amber-500/10 text-amber-600 hover:shadow-amber-500/10 dark:text-amber-400",
        gradient:
          "border-transparent bg-gradient-to-r from-primary to-accent text-white shadow-sm shadow-primary/20 hover:shadow-md hover:shadow-primary/25 hover:brightness-110",
      },
    },
    defaultVariants: { variant: "secondary" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
