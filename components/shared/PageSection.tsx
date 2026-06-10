import { cn } from "@/lib/utils";
import { SECTION } from "@/lib/design-tokens";

interface PageSectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  as?: "section" | "div";
  size?: "default" | "sm";
}

export function PageSection({
  children,
  className,
  id,
  as: Tag = "section",
  size = "default",
}: PageSectionProps) {
  return (
    <Tag
      id={id}
      className={cn(
        "relative section-content",
        SECTION.scrollMargin,
        size === "default" ? SECTION.padding : SECTION.paddingSm,
        className,
      )}
    >
      {children}
    </Tag>
  );
}
