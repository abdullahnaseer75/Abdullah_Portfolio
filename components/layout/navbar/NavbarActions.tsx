"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CursorToggle } from "@/components/cursor/CursorToggle";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { Magnetic, InteractiveButton } from "@/components/motion";

export function NavbarActions() {
  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      <Magnetic strength={0.2}>
        <ThemeToggle className="hidden sm:flex" />
      </Magnetic>

      <Magnetic strength={0.2}>
        <CursorToggle className="hidden sm:flex" />
      </Magnetic>

      <div className="hidden md:block">
        <InteractiveButton
          asChild
          size="sm"
          magnetic
          className="gap-1.5 shadow-lg shadow-primary/15"
        >
          <Link href="/contact" data-cursor="hover">
            Let&apos;s Talk
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </Link>
        </InteractiveButton>
      </div>
    </div>
  );
}
