"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowDownRight,
  Download,
  Mail,
  MapPin,
  Copy,
  Check,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { PROFILE } from "@/data/profile";
import { NeuReveal } from "@/components/motion/MotionPrimitives";

export function HeroSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast.success("Email copied to clipboard", {
        description: PROFILE.email,
      });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Unable to copy email. Please copy it manually.");
    }
  };

  const renderSocialIcon = (icon: "github" | "linkedin" | "mail") => {
    switch (icon) {
      case "linkedin":
        return (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect width="4" height="12" x="2" y="9" />
            <circle cx="4" cy="4" r="2" />
          </svg>
        );
      case "github":
        return (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
            <path d="M9 18c-4.51 2-5-2-7-2" />
          </svg>
        );
      case "mail":
        return <Mail className="h-4 w-4" aria-hidden="true" />;
    }
  };

  return (
    <section
      id="about"
      aria-labelledby="hero-heading"
      className="mx-auto max-w-6xl px-4 pt-6 pb-16 sm:px-6 sm:pt-10 sm:pb-20 lg:px-8"
    >
      <NeuReveal>
        <div className="neu-flat rounded-[2rem] p-6 sm:p-10 lg:p-12">
          {/* Top Split: Bio/CTAs on Left, Portrait on Right */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Narrative, Contact Actions & Socials */}
            <div className="flex flex-col items-start lg:col-span-7">
              {/* Availability Pill */}
              <div className="neu-pressed mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-slate-700 sm:text-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                <span>{PROFILE.availability}</span>
              </div>

              <h1
                id="hero-heading"
                className="font-jakarta text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
              >
                Hi, I&apos;m{" "}
                <span className="text-indigo-700">{PROFILE.name}</span>.
              </h1>

              <p className="mt-3 flex items-center gap-2 font-jakarta text-lg font-semibold text-slate-700 sm:text-xl">
                <Sparkles className="h-5 w-5 shrink-0 text-indigo-600" aria-hidden="true" />
                <span>{PROFILE.role}</span>
              </p>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {PROFILE.tagline}
              </p>

              {/* Location & Copyable Email Metadata */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                  {PROFILE.location}
                </span>

                <span className="hidden text-slate-400 sm:inline" aria-hidden="true">
                  •
                </span>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={`Copy email address ${PROFILE.email}`}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1 text-slate-700 transition-colors hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-indigo-600"
                >
                  <span>{PROFILE.email}</span>
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="mt-8 flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:items-center">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 py-3.5 text-base font-semibold text-white shadow-[6px_6px_14px_#c5ccd4,-6px_-6px_14px_#ffffff] transition-all hover:bg-indigo-700 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
                >
                  <span>Get in Touch</span>
                  <ArrowDownRight className="h-5 w-5" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="neu-button inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-base font-semibold text-slate-800 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
                >
                  <Download className="h-5 w-5 text-indigo-600" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>

              {/* Social Links */}
              <div className="mt-7 flex items-center gap-3.5" aria-label="Social and profile links">
                {PROFILE.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={social.label}
                    className="neu-button flex h-11 w-11 items-center justify-center rounded-2xl text-slate-700 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
                  >
                    {renderSocialIcon(social.icon)}
                  </a>
                ))}
              </div>
            </div>

            {/* Right Column: Neomorphic Portrait Frame */}
            <div className="flex flex-col items-center justify-center lg:col-span-5">
              <div className="neu-flat relative flex h-64 w-64 items-center justify-center rounded-full p-4 sm:h-80 sm:w-80">
                <div className="neu-pressed relative h-full w-full overflow-hidden rounded-full p-2">
                  <div className="relative h-full w-full overflow-hidden rounded-full bg-slate-200">
                    <Image
                      src={PROFILE.avatarUrl}
                      alt={`${PROFILE.name} - ${PROFILE.role}`}
                      fill
                      priority
                      sizes="(max-width: 640px) 240px, 304px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width Impact Metrics Row */}
          <div
            className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-300/60 pt-8 sm:grid-cols-3 sm:gap-6"
            aria-label="Career impact highlights"
          >
            {PROFILE.highlights.map((item) => (
              <div
                key={item.label}
                className="neu-pressed flex items-center justify-between rounded-2xl px-6 py-4 sm:flex-col sm:justify-center sm:px-6 sm:py-5 sm:text-center"
              >
                <span className="font-jakarta text-xl font-extrabold text-indigo-700 sm:text-2xl lg:text-[1.75rem]">
                  {item.value}
                </span>
                <span className="text-xs font-semibold tracking-wide text-slate-600 sm:mt-1.5 sm:text-sm">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </NeuReveal>
    </section>
  );
}   