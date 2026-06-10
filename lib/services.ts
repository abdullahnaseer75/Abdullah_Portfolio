export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: "code" | "react" | "nextjs" | "responsive" | "landing" | "ui";
  features: string[];
  gradient: string;
}

export const SERVICES_PAGE = {
  eyebrow: "Services",
  title: "Premium frontend services",
  subtitle: "End-to-end solutions built with modern React ecosystems",
  description:
    "I help startups and businesses ship polished, high-performance web experiences — from landing pages to full-scale applications. Every project is crafted with precision, performance, and pixel-perfect attention to detail.",
} as const;

export const SERVICE_ITEMS: ServiceItem[] = [
  {
    id: "frontend-development",
    title: "Frontend Development",
    description:
      "Production-grade web applications with clean architecture, modern tooling, and best practices baked in from day one.",
    icon: "code",
    gradient: "from-indigo-500 to-violet-600",
    features: [
      "Component-driven architecture",
      "TypeScript & strict typing",
      "Performance optimization",
      "Cross-browser compatibility",
    ],
  },
  {
    id: "react-development",
    title: "React Development",
    description:
      "Scalable React applications with hooks, context, state management, and reusable component libraries.",
    icon: "react",
    gradient: "from-cyan-500 to-blue-600",
    features: [
      "Custom hooks & patterns",
      "State management (Zustand, Redux)",
      "Testing with Jest & RTL",
      "Code splitting & lazy loading",
    ],
  },
  {
    id: "nextjs-development",
    title: "Next.js Development",
    description:
      "Full-stack-ready Next.js apps with SSR, SSG, API routes, and deployment optimized for Vercel.",
    icon: "nextjs",
    gradient: "from-slate-600 to-slate-900 dark:from-slate-400 dark:to-white",
    features: [
      "App Router & Server Components",
      "SEO & metadata optimization",
      "API integration",
      "Edge & serverless deployment",
    ],
  },
  {
    id: "responsive-web-design",
    title: "Responsive Web Design",
    description:
      "Flawless experiences across all devices — mobile-first layouts that adapt beautifully from phone to desktop.",
    icon: "responsive",
    gradient: "from-emerald-500 to-teal-600",
    features: [
      "Mobile-first approach",
      "Fluid typography & spacing",
      "Touch-friendly interactions",
      "Retina-ready assets",
    ],
  },
  {
    id: "landing-page-development",
    title: "Landing Page Development",
    description:
      "High-converting landing pages with compelling copy placement, smooth animations, and conversion-focused UX.",
    icon: "landing",
    gradient: "from-orange-500 to-rose-600",
    features: [
      "Conversion-optimized layouts",
      "Scroll animations & micro-interactions",
      "Fast load times (< 2s LCP)",
      "Analytics & form integration",
    ],
  },
  {
    id: "ui-implementation",
    title: "UI Implementation",
    description:
      "Pixel-perfect translation of Figma designs into production-ready code with design system consistency.",
    icon: "ui",
    gradient: "from-pink-500 to-purple-600",
    features: [
      "Figma-to-code workflow",
      "Design token integration",
      "Dark mode support",
      "Accessibility (WCAG AA)",
    ],
  },
];
