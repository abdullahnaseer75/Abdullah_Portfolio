import Image from "next/image";
import { cn } from "@/lib/utils";
import { BRAND } from "@/lib/brand";

type ProfileImageSize = "xs" | "sm" | "md" | "lg" | "xl" | "hero";
type ProfileImageShape = "rounded" | "circle";

interface ProfileImageProps {
  size?: ProfileImageSize;
  className?: string;
  priority?: boolean;
  variant?: "avatar" | "full";
  shape?: ProfileImageShape;
}

const sizeMap: Record<
  ProfileImageSize,
  { className: string; width: number; height: number; sizes: string }
> = {
  xs: { className: "h-8 w-8", width: 32, height: 32, sizes: "32px" },
  sm: { className: "h-9 w-9 sm:h-10 sm:w-10", width: 40, height: 40, sizes: "40px" },
  md: { className: "h-11 w-11 sm:h-12 sm:w-12", width: 48, height: 48, sizes: "48px" },
  lg: { className: "h-16 w-16 sm:h-20 sm:w-20", width: 80, height: 80, sizes: "80px" },
  xl: { className: "h-20 w-20", width: 80, height: 80, sizes: "80px" },
  hero: { className: "", width: 1147, height: 1371, sizes: "(max-width: 1024px) 90vw, 420px" },
};

const objectClass = "object-cover object-[center_20%]";

export function ProfileImage({
  size = "md",
  className,
  priority = false,
  variant = "avatar",
  shape = "rounded",
}: ProfileImageProps) {
  const config = sizeMap[size];
  const src = variant === "avatar" ? BRAND.profileAvatar : BRAND.profile;
  const radiusClass = shape === "circle" ? "rounded-full" : "rounded-xl";

  if (size === "hero") {
    return (
      <div className={cn("relative h-full w-full", className)}>
        <Image
          src={src}
          alt={BRAND.alt}
          fill
          priority={priority}
          unoptimized
          sizes={config.sizes}
          className={objectClass}
        />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={BRAND.alt}
      width={config.width}
      height={config.height}
      priority={priority}
      unoptimized
      sizes={config.sizes}
      className={cn(
        objectClass,
        radiusClass,
        config.className,
        className,
      )}
    />
  );
}
