"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { personalInfo } from "@/data/portfolio";

type FormStatus = "idle" | "loading" | "success" | "error";

interface FormData {
  name: string;
  email: string;
  message: string;
}

function FloatingLabelInput({
  id,
  label,
  type = "text",
  value,
  onChange,
  required = false,
  multiline = false,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  multiline?: boolean;
}) {
  const [isFocused, setIsFocused] = useState(false);
  const isActive = isFocused || value.length > 0;

  const inputClasses = cn(
    "w-full px-4 pt-6 pb-2 rounded-xl",
    "bg-slate-900/50 border border-slate-800/50",
    "text-white placeholder-transparent",
    "focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30",
    "transition-all duration-300",
    "peer"
  );

  const labelClasses = cn(
    "absolute left-4 transition-all duration-300 pointer-events-none",
    isActive
      ? "top-2 text-xs text-blue-400"
      : "top-1/2 -translate-y-1/2 text-muted-foreground"
  );

  return (
    <div className="relative">
      {multiline ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          required={required}
          rows={5}
          className={cn(inputClasses, "resize-none")}
          placeholder={label}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          required={required}
          className={inputClasses}
          placeholder={label}
        />
      )}
      <label
        htmlFor={id}
        className={cn(labelClasses, multiline && !isActive && "top-6")}
      >
        {label}
      </label>
    </div>
  );
}

export function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Simulate success (in production, you'd send to an API)
    setStatus("success");
    setFormData({ name: "", email: "", message: "" });

    // Reset status after 3 seconds
    setTimeout(() => setStatus("idle"), 3000);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 relative">
      {/* Background accent */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-2/3 bg-gradient-to-l from-purple-500/5 to-transparent blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <motion.span
            className="inline-block text-sm font-medium text-blue-400 uppercase tracking-widest mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Contact
          </motion.span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Get in{" "}
            <span className="gradient-text-accent">Touch</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? I&apos;d love to hear
            from you.
          </p>
        </motion.div>

        {/* Contact form */}
        <motion.div
          className="max-w-xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <FloatingLabelInput
              id="name"
              label="Your Name"
              value={formData.name}
              onChange={(value) =>
                setFormData((prev) => ({ ...prev, name: value }))
              }
              required
            />

            <FloatingLabelInput
              id="email"
              label="Your Email"
              type="email"
              value={formData.email}
              onChange={(value) =>
                setFormData((prev) => ({ ...prev, email: value }))
              }
              required
            />

            <FloatingLabelInput
              id="message"
              label="Your Message"
              value={formData.message}
              onChange={(value) =>
                setFormData((prev) => ({ ...prev, message: value }))
              }
              required
              multiline
            />

            {/* Submit button with states */}
            <motion.button
              type="submit"
              disabled={status === "loading" || status === "success"}
              className={cn(
                "w-full py-4 px-6 rounded-xl font-medium",
                "flex items-center justify-center gap-2",
                "transition-all duration-300",
                status === "success"
                  ? "bg-green-500/20 text-green-400 border border-green-500/30"
                  : status === "error"
                  ? "bg-red-500/20 text-red-400 border border-red-500/30"
                  : "bg-white text-slate-950 hover:bg-slate-100",
                "disabled:opacity-70 disabled:cursor-not-allowed"
              )}
              whileHover={status === "idle" ? { scale: 1.02 } : {}}
              whileTap={status === "idle" ? { scale: 0.98 } : {}}
            >
              <AnimatePresence mode="wait">
                {status === "loading" && (
                  <motion.span
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </motion.span>
                )}
                {status === "success" && (
                  <motion.span
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle className="w-5 h-5" />
                    Message Sent!
                  </motion.span>
                )}
                {status === "error" && (
                  <motion.span
                    key="error"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <AlertCircle className="w-5 h-5" />
                    Failed to send
                  </motion.span>
                )}
                {status === "idle" && (
                  <motion.span
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    Send Message
                    <Send className="w-4 h-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </form>

          {/* Alternative contact */}
          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <p className="text-muted-foreground text-sm mb-2">
              Prefer email?
            </p>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-blue-400 hover:text-blue-300 transition-colors font-medium"
            >
              {personalInfo.email}
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
