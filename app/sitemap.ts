import type { MetadataRoute } from "next";
import { SITE, NAV_ITEMS } from "@/lib/constants";

const priorities: Record<string, number> = {
  "/": 1,
  "/services": 0.9,
  "/contact": 0.9,
  "/about": 0.85,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return NAV_ITEMS.map((item) => ({
    url: `${SITE.url}${item.href === "/" ? "" : item.href}`,
    lastModified: new Date(),
    changeFrequency: item.href === "/" ? "weekly" : "monthly",
    priority: priorities[item.href] ?? 0.7,
  }));
}
