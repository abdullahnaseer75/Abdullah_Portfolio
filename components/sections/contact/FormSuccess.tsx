"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Sparkles } from "lucide-react";
import { InteractiveButton } from "@/components/motion";

interface FormSuccessProps {
  onReset: () => void;
}

export function FormSuccess({ onReset }: FormSuccessProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="flex flex-col items-center py-12 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.1, type: "spring", stiffness: 400, damping: 20 }}
        className="relative"
      >
        <div className="absolute inset-0 rounded-full bg-emerald-500/20 blur-xl" />
        <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10">
          <CheckCircle2 className="h-10 w-10 text-emerald-500" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        <div className="mt-6 flex items-center justify-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <h3 className="text-2xl font-semibold tracking-tight">
            Message sent!
          </h3>
        </div>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
          Thank you for reaching out. I&apos;ve received your message and will
          get back to you within 24 hours.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <InteractiveButton variant="secondary" className="mt-8" onClick={onReset} magnetic>
          Send another message
        </InteractiveButton>
      </motion.div>
    </motion.div>
  );
}
