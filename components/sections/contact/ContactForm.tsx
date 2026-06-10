"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";
import { Send, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { InteractiveButton } from "@/components/motion";
import { FloatingInput } from "@/components/ui/floating-input";
import { FloatingTextarea } from "@/components/ui/floating-textarea";
import { FormSuccess } from "@/components/sections/contact/FormSuccess";
import {
  EMPTY_FORM,
  validateContactForm,
  type ContactFormData,
  type ContactFormErrors,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

export function ContactForm({ className }: { className?: string }) {
  const [form, setForm] = useState<ContactFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactFormData, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;
    const field = name as keyof ContactFormData;

    setForm((prev) => ({ ...prev, [field]: value }));

    if (touched[field]) {
      const next = { ...form, [field]: value };
      setErrors(validateContactForm(next));
    }
  }

  function handleBlur(field: keyof ContactFormData) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateContactForm(form));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const validationErrors = validateContactForm(form);
    setErrors(validationErrors);
    setTouched({ name: true, email: true, subject: true, message: true });

    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);
    setSubmitted(true);
  }

  function handleReset() {
    setForm(EMPTY_FORM);
    setErrors({});
    setTouched({});
    setSubmitted(false);
  }

  return (
    <div
      className={cn(
        "glass relative overflow-hidden rounded-2xl border border-border p-6 sm:p-8 lg:p-10",
        className,
      )}
    >
      <div className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative mb-8">
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
          Send a message
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Fill out the form below and I&apos;ll get back to you as soon as possible.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <FormSuccess onReset={handleReset} />
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            noValidate
            className="relative space-y-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <FloatingInput
                name="name"
                label="Your Name"
                value={form.name}
                onChange={handleChange}
                onBlur={() => handleBlur("name")}
                error={touched.name ? errors.name : undefined}
                disabled={loading}
                autoComplete="name"
              />
              <FloatingInput
                name="email"
                label="Email Address"
                type="email"
                value={form.email}
                onChange={handleChange}
                onBlur={() => handleBlur("email")}
                error={touched.email ? errors.email : undefined}
                disabled={loading}
                autoComplete="email"
              />
            </div>

            <FloatingInput
              name="subject"
              label="Subject"
              value={form.subject}
              onChange={handleChange}
              onBlur={() => handleBlur("subject")}
              error={touched.subject ? errors.subject : undefined}
              disabled={loading}
            />

            <FloatingTextarea
              name="message"
              label="Your Message"
              value={form.message}
              onChange={handleChange}
              onBlur={() => handleBlur("message")}
              error={touched.message ? errors.message : undefined}
              disabled={loading}
              rows={5}
            />

            <motion.div whileHover={{ scale: loading ? 1 : 1.01 }} whileTap={{ scale: loading ? 1 : 0.99 }}>
              <InteractiveButton type="submit" className="w-full" size="lg" disabled={loading} magnetic>
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending message...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="h-4 w-4" />
                  </>
                )}
              </InteractiveButton>
            </motion.div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
