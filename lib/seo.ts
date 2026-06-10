import type { Metadata } from "next";
import { SITE } from "@/lib/constants";

interface PageSEO {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
}

const defaultKeywords = [
  "frontend developer",
  "React developer",
  "Next.js developer",
  "TypeScript",
  "UI engineer",
  "Abdullah Naseer",
  "portfolio",
  "freelance developer",
];

export function createMetadata({
  title,
  description,
  path = "",
  keywords = defaultKeywords,
}: PageSEO): Metadata {
  const url = `${SITE.url}${path}`;

  return {
    title: {
      default: title,
      template: `%s | ${SITE.name}`,
    },
    description,
    metadataBase: new URL(SITE.url),
    alternates: { canonical: url },
    keywords,
    authors: [{ name: SITE.name, url: SITE.url }],
    creator: SITE.name,
    publisher: SITE.name,
    category: "technology",
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@abdullahnaseer",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export const homeMetadata = createMetadata({
  title: SITE.title,
  description: SITE.description,
  path: "/",
  keywords: [
    ...defaultKeywords,
    "premium web design",
    "Framer Motion",
    "design systems",
  ],
});

export const aboutMetadata = createMetadata({
  title: `About — ${SITE.name}`,
  description: `Learn about ${SITE.name}, a frontend developer specializing in React, Next.js, and premium web experiences.`,
  path: "/about",
  keywords: [...defaultKeywords, "about", "experience", "skills"],
});

export const servicesMetadata = createMetadata({
  title: `Services — ${SITE.name}`,
  description: `Professional frontend development services including web development, UI implementation, motion design, and consulting.`,
  path: "/services",
  keywords: [...defaultKeywords, "web development services", "UI development", "consulting"],
});

export const contactMetadata = createMetadata({
  title: `Contact — ${SITE.name}`,
  description: `Get in touch with ${SITE.name} for your next frontend project. Available for freelance and contract work worldwide.`,
  path: "/contact",
  keywords: [...defaultKeywords, "hire frontend developer", "contact", "freelance"],
});

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  url: SITE.url,
  email: SITE.email,
  jobTitle: SITE.role,
  description: SITE.description,
  sameAs: [
    "https://github.com",
    "https://linkedin.com",
    "https://twitter.com",
  ],
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
    "Web Accessibility",
  ],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
  author: { "@type": "Person", name: SITE.name },
};
