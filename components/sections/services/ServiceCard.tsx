"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Check } from "lucide-react";
import {
  Code2,
  Layers,
  Rocket,
  Smartphone,
  LayoutTemplate,
  Paintbrush,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { ServiceItem } from "@/lib/services";

const iconMap: Record<ServiceItem["icon"], LucideIcon> = {
  code: Code2,
  react: Layers,
  nextjs: Rocket,
  responsive: Smartphone,
  landing: LayoutTemplate,
  ui: Paintbrush,
};

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const spring = { stiffness: 200, damping: 20 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), spring);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), spring);

  const Icon = iconMap[service.icon];

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000 }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="group h-full"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-full"
      >
        {/* Gradient border glow */}
        <div
          className={cn(
            "absolute -inset-px rounded-2xl bg-gradient-to-br opacity-40 blur-sm transition-opacity duration-500 group-hover:opacity-80",
            service.gradient,
          )}
        />

        {/* Animated gradient border */}
        <div
          className={cn(
            "relative h-full rounded-2xl bg-gradient-to-br p-[1px] transition-shadow duration-500 group-hover:shadow-2xl group-hover:shadow-primary/10",
            service.gradient,
          )}
        >
          <div className="relative flex h-full flex-col overflow-hidden rounded-[15px] bg-background/95 p-6 backdrop-blur-xl sm:p-8">
            {/* Floating orb inside card */}
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gradient-to-br opacity-10 blur-3xl transition-all duration-700 group-hover:opacity-25 group-hover:scale-125",
                service.gradient,
              )}
            />

            {/* Icon */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className={cn(
                "relative mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg",
                service.gradient,
              )}
              style={{ transform: "translateZ(30px)" }}
            >
              <Icon className="h-6 w-6" strokeWidth={1.75} />
            </motion.div>

            {/* Content */}
            <div style={{ transform: "translateZ(20px)" }}>
              <span className="text-xs font-mono text-muted-foreground">
                0{index + 1}
              </span>
              <h3 className="mt-1 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {service.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {service.description}
              </p>

              <ul className="mt-6 space-y-2.5">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-foreground/90"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom accent line */}
            <div
              className={cn(
                "absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r transition-all duration-500 group-hover:w-full",
                service.gradient,
              )}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
