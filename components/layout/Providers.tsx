"use client";

import { MotionProvider } from "@/context/MotionContext";
import { CursorProvider } from "@/context/CursorContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { CustomCursor } from "@/components/cursor/CustomCursor";
import { Toaster } from "@/components/ui/sonner";
import { AnimationProvider, ScrollProgress } from "@/components/motion";
import { LoadingExperience } from "@/components/loading";
import { FloatingContactButton } from "@/components/layout/FloatingContactButton";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <MotionProvider>
        <LoadingExperience>
          <AnimationProvider>
            <CursorProvider>
              <ScrollProgress />
              <CustomCursor />
              {children}
              <FloatingContactButton />
              <Toaster position="bottom-right" richColors closeButton />
            </CursorProvider>
          </AnimationProvider>
        </LoadingExperience>
      </MotionProvider>
    </ThemeProvider>
  );
}
