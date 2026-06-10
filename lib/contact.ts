export const CONTACT_PAGE = {
  eyebrow: "Contact",
  title: "Let's build something great together",
  description:
    "Have a project in mind, a question, or just want to connect? I'd love to hear from you. Drop a message and I'll respond within 24 hours.",
} as const;

export const CONTACT_DETAILS = {
  fullName: "Abdullah Naseer",
  email: "Abdullahnaseer75a@gmail.com",
  phone: "03328442221",
  phoneInternational: "+923328442221",
  whatsappUrl: "https://wa.me/923328442221",
  mailtoUrl: "mailto:Abdullahnaseer75a@gmail.com",
} as const;

export const AVAILABILITY = {
  status: "available" as const,
  label: "Available for new projects",
  responseTime: "Usually responds within 24 hours",
  timezone: "GMT+5 (Pakistan Standard Time)",
  workingHours: "Mon – Fri, 9:00 AM – 6:00 PM",
} as const;

export const CONTACT_INFO = [
  {
    id: "name",
    label: "Name",
    value: CONTACT_DETAILS.fullName,
  },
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
    label: "Response Time",
    value: "Within 24 hours",
  },
] as const;

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!data.name.trim()) {
    errors.name = "Name is required";
  } else if (data.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }

  if (!data.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Please enter a valid email address";
  }

  if (!data.subject.trim()) {
    errors.subject = "Subject is required";
  } else if (data.subject.trim().length < 3) {
    errors.subject = "Subject must be at least 3 characters";
  }

  if (!data.message.trim()) {
    errors.message = "Message is required";
  } else if (data.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters";
  }

  return errors;
}

export const EMPTY_FORM: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};
