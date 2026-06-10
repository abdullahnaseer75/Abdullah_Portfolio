"use client";

import { InitialLoader } from "@/components/loading/InitialLoader";
import { PageLoader } from "@/components/loading/PageLoader";
import { RouteProgress } from "@/components/loading/RouteProgress";
import { LoadingProvider } from "@/context/LoadingContext";

export function LoadingExperience({ children }: { children: React.ReactNode }) {
  return (
    <LoadingProvider>
      <InitialLoader />
      <RouteProgress />
      <PageLoader />
      {children}
    </LoadingProvider>
  );
}
