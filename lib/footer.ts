import { CONTACT_DETAILS } from "@/lib/contact";

export const FOOTER = {
  quickLinksTitle: "Quick Links",
  socialTitle: "Follow Me",
  contactTitle: "Get in Touch",
  craftedWith: "Crafted with Next.js & Tailwind CSS",
} as const;

export const FOOTER_CONTACT = [
  {
    id: "email",
    label: "Email",
    value: CONTACT_DETAILS.email,
    href: CONTACT_DETAILS.mailtoUrl,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: CONTACT_DETAILS.phone,
    href: CONTACT_DETAILS.whatsappUrl,
  },
  {
    id: "response",
    label: "Response",
    value: "Within 24 hours",
  },
] as const;
