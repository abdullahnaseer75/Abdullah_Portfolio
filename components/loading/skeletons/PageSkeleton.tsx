import { cn } from "@/lib/utils";

interface ShimmerSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export function ShimmerSkeleton({ className, ...props }: ShimmerSkeletonProps) {
  return (
    <div
      className={cn("skeleton-shimmer relative overflow-hidden rounded-xl", className)}
      {...props}
    />
  );
}

export function HeroSkeleton() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-28 pb-16 sm:px-6 sm:pt-36 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-6 text-center">
        <ShimmerSkeleton className="mx-auto h-4 w-24" />
        <ShimmerSkeleton className="mx-auto h-12 w-full max-w-xl" />
        <ShimmerSkeleton className="mx-auto h-12 w-full max-w-lg" />
        <ShimmerSkeleton className="mx-auto h-5 w-full max-w-2xl" />
        <ShimmerSkeleton className="mx-auto h-5 w-full max-w-xl" />
        <div className="flex justify-center gap-3 pt-4">
          <ShimmerSkeleton className="h-11 w-32" />
          <ShimmerSkeleton className="h-11 w-32" />
        </div>
      </div>
    </div>
  );
}

export function CardGridSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="space-y-4 rounded-2xl border border-border p-6"
        >
          <ShimmerSkeleton className="h-40 w-full" />
          <ShimmerSkeleton className="h-5 w-3/4" />
          <ShimmerSkeleton className="h-4 w-full" />
          <ShimmerSkeleton className="h-4 w-5/6" />
          <div className="flex gap-2 pt-2">
            <ShimmerSkeleton className="h-6 w-16" />
            <ShimmerSkeleton className="h-6 w-16" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ContentBlockSkeleton() {
  return (
    <div className="space-y-4">
      <ShimmerSkeleton className="h-4 w-28" />
      <ShimmerSkeleton className="h-8 w-2/3" />
      <ShimmerSkeleton className="h-4 w-full" />
      <ShimmerSkeleton className="h-4 w-full" />
      <ShimmerSkeleton className="h-4 w-4/5" />
    </div>
  );
}

export function PageSkeleton({ variant = "default" }: { variant?: "default" | "grid" | "content" }) {
  return (
    <div className="opacity-80">
      <HeroSkeleton />
      <div className="mx-auto w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        {variant === "grid" && <CardGridSkeleton count={6} />}
        {variant === "content" && (
          <div className="grid gap-10 lg:grid-cols-2">
            <ContentBlockSkeleton />
            <ContentBlockSkeleton />
          </div>
        )}
        {variant === "default" && (
          <>
            <ContentBlockSkeleton />
            <div className="mt-12">
              <CardGridSkeleton count={3} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
