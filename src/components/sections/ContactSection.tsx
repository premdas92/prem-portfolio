"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Send,
  Mail,
  Download,
  MapPin,
  CheckCircle2,
  Loader2,
  Copy,
  Check,
} from "lucide-react";
import { toast } from "sonner";
import { PROFILE } from "@/data/profile";
import { NeuReveal } from "@/components/motion/MotionPrimitives";

const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid work or personal email."),
  company: z.string().trim().optional(),
  roleType: z.string().trim().optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about the role or opportunity (min 10 chars).")
    .max(2000, "Message cannot exceed 2000 characters."),
  website: z.string().optional(),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      roleType: "Senior Frontend Engineer",
      message: "",
      website: "",
    },
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Could not copy email automatically.");
    }
  };

  const onSubmit = async (values: ContactFormValues) => {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        toast.error(data.message || "Unable to send message. Please try again.");
        return;
      }

      setSubmitted(true);
      reset();
      toast.success("Message sent!", {
        description: "Thank you for reaching out. I will get back to you promptly.",
      });
    } catch {
      toast.error("Network error. Please try emailing directly.");
    }
  };

  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="mx-auto max-w-6xl px-4 pt-16 pb-20 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8"
      >
        <NeuReveal>
          <div className="neu-flat rounded-[2rem] p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Direct Recruiter Info */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-indigo-700">
                    Connect & Hire
                  </p>
                  <h2
                    id="contact-heading"
                    className="mt-1 font-jakarta text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
                  >
                    Let&apos;s Discuss Your Team&apos;s Roadmap
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                    Looking for a Senior or Staff Frontend Engineer to lead React/Next.js architecture, design systems, or performance initiatives? Send a message here or download my resume directly.
                  </p>

                  {/* Direct Contact Cards */}
                  <div className="mt-8 space-y-4">
                    <div className="neu-pressed flex items-center justify-between gap-3 rounded-2xl p-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="neu-sm flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-indigo-700">
                          <Mail className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-slate-500">Direct Email</p>
                          <p className="truncate text-sm font-semibold text-slate-800">
                            {PROFILE.email}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="neu-button flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-700 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-indigo-600"
                      >
                        {copied ? (
                          <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                        ) : (
                          <Copy className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    <div className="neu-pressed flex items-center gap-3 rounded-2xl p-4">
                      <div className="neu-sm flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-indigo-700">
                        <MapPin className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-slate-500">Location & Mode</p>
                        <p className="text-sm font-semibold text-slate-800">
                          {PROFILE.location} • Hybrid / Remote
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Secondary Resume Download Card */}
                <div className="mt-8 pt-6 border-t border-slate-300/60">
                  <a
                    href={PROFILE.resumeUrl}
                    download={PROFILE.resumeFileName}
                    className="neu-button flex w-full items-center justify-center gap-2.5 rounded-2xl px-5 py-3.5 text-sm font-semibold text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Full Resume (PDF)</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Accessible Neomorphic Contact Form */}
              <div className="lg:col-span-7">
                {submitted ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="neu-pressed flex h-full min-h-[360px] flex-col items-center justify-center rounded-3xl p-8 text-center"
                  >
                    <div className="neu-sm flex h-14 w-14 items-center justify-center rounded-2xl text-emerald-600">
                      <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-jakarta text-xl font-bold text-slate-900">
                      Message Received
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                      Thank you for getting in touch. I appreciate you considering my profile and will reply to your email shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="neu-button mt-6 rounded-2xl px-5 py-2.5 text-sm font-semibold text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="space-y-5"
                  >
                    {/* Honeypot field — invisible to humans and screen readers, filled only by bots */}
                    <div aria-hidden="true" className="sr-only">
                      <label htmlFor="contact-website">Website</label>
                      <input
                        id="contact-website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        {...register("website")}
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Name Field */}
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                          Your Name <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          autoComplete="name"
                          placeholder="Priya Sharma"
                          aria-invalid={!!errors.name}
                          aria-describedby={errors.name ? "name-error" : undefined}
                          {...register("name")}
                          className="neu-pressed w-full rounded-2xl px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-2 focus:outline-indigo-600"
                        />
                        {errors.name && (
                          <p
                            id="name-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-rose-600"
                          >
                            {errors.name.message}
                          </p>
                        )}
                      </div>

                      {/* Email Field */}
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                          Work Email <span className="text-rose-600">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          autoComplete="email"
                          placeholder="priya@company.com"
                          aria-invalid={!!errors.email}
                          aria-describedby={errors.email ? "email-error" : undefined}
                          {...register("email")}
                          className="neu-pressed w-full rounded-2xl px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-2 focus:outline-indigo-600"
                        />
                        {errors.email && (
                          <p
                            id="email-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-rose-600"
                          >
                            {errors.email.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Company Field */}
                      <div>
                        <label
                          htmlFor="contact-company"
                          className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                          Company / Agency
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          autoComplete="organization"
                          placeholder="Acme Technologies"
                          {...register("company")}
                          className="neu-pressed w-full rounded-2xl px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-2 focus:outline-indigo-600"
                        />
                      </div>

                      {/* Target Role */}
                      <div>
                        <label
                          htmlFor="contact-role"
                          className="mb-2 block text-sm font-semibold text-slate-700"
                        >
                          Role Opportunity
                        </label>
                        <select
                          id="contact-role"
                          {...register("roleType")}
                          className="neu-pressed w-full rounded-2xl px-4 py-3 text-sm text-slate-800 focus:outline-2 focus:outline-indigo-600"
                        >
                          <option value="Senior Frontend Engineer">Senior Frontend Engineer</option>
                          <option value="Staff / Lead Frontend Engineer">
                            Staff / Lead Frontend Engineer
                          </option>
                          <option value="UI Architect">UI Architect</option>
                          <option value="Full-Stack (React / Node / FastAPI)">
                            Full-Stack (React / Node / FastAPI)
                          </option>
                          <option value="Other Opportunity">Other Opportunity</option>
                        </select>
                      </div>
                    </div>

                    {/* Message Field */}
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-2 block text-sm font-semibold text-slate-700"
                      >
                        Message <span className="text-rose-600">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        placeholder="Hi Prem, we're hiring for a Senior Frontend role focusing on React and Design Systems..."
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? "message-error" : undefined}
                        {...register("message")}
                        className="neu-pressed w-full resize-y rounded-2xl px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-2 focus:outline-indigo-600"
                      />
                      {errors.message && (
                        <p
                          id="message-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-rose-600"
                        >
                          {errors.message.message}
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-indigo-600 px-6 py-3.5 text-base font-semibold text-white shadow-[6px_6px_14px_#c5ccd4,-6px_-6px_14px_#ffffff] transition-all hover:bg-indigo-700 hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </NeuReveal>
      </section>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-slate-300/60 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © 2026 {PROFILE.name}. Built with Next.js, Tailwind CSS & Accessible Motion.
          </p>
          <a
            href="#about"
            className="font-semibold text-slate-600 transition-colors hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-indigo-600"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}