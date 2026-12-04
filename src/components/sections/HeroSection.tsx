"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Download,
  Mail,
  MapPin,
  Copy,
  Check,
  ArrowDownRight,
} from "lucide-react";
import { toast } from "sonner";
import { PROFILE } from "@/data/profile";

function LinkedInIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function HeroSection() {
  const [imgError, setImgError] = useState(false);
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast.success("Email copied to clipboard", {
        description: PROFILE.email,
      });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Unable to copy email. Please use the contact form below.");
    }
  };

  const renderSocialIcon = (icon: "github" | "linkedin" | "mail") => {
    switch (icon) {
      case "linkedin":
        return <LinkedInIcon className="h-5 w-5" />;
      case "github":
        return <GitHubIcon className="h-5 w-5" />;
      case "mail":
        return <Mail className="h-5 w-5" aria-hidden="true" />;
    }
  };

  return (
    <section
      id="about"
      aria-labelledby="hero-heading"
      className="mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-6 sm:pt-12 sm:pb-24 lg:px-8"
    >
      <div className="neu-flat rounded-[2rem] p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Details & Actions */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start lg:col-span-7"
          >
            {/* Availability Status Pill */}
            <div className="neu-pressed mb-6 inline-flex items-center gap-2.5 rounded-full px-4 py-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600" />
              </span>
              <span className="text-xs font-semibold tracking-wide text-slate-700 sm:text-sm">
                {PROFILE.availability}
              </span>
            </div>

            {/* Name & Role */}
            <h1
              id="hero-heading"
              className="font-jakarta text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
            >
              Hi, I&apos;m <span className="text-indigo-700">{PROFILE.name}</span>.
              <span className="mt-2 block text-2xl font-bold text-slate-700 sm:text-3xl">
                {PROFILE.role}
              </span>
            </h1>

            {/* Tagline */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {PROFILE.tagline}
            </p>

            {/* Location & Quick Email */}
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                {PROFILE.location}
              </span>
              <span className="hidden sm:inline text-slate-400" aria-hidden="true">
                •
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={`Copy email address ${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-slate-700 transition-colors hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-indigo-600"
              >
                <span>{PROFILE.email}</span>
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 text-slate-500" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Primary Action Buttons */}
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
                className="neu-button inline-flex items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 text-base font-semibold text-slate-800 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
              >
                <Download className="h-5 w-5 text-indigo-600" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-3" aria-label="Social and contact links">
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
          </motion.div>

          {/* Right Column: Neomorphic Portrait Frame & Key Metrics */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center lg:col-span-5"
          >
            {/* Extruded Outer Ring + Recessed Photo Well */}
            <div className="neu-flat relative flex h-64 w-64 items-center justify-center rounded-full p-4 sm:h-76 sm:w-76">
              <div className="neu-pressed relative h-full w-full overflow-hidden rounded-full p-2">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-slate-200">
                  {!imgError ? (
                    <Image
                      src={PROFILE.avatarUrl}
                      alt={`Portrait of ${PROFILE.name}, ${PROFILE.role}`}
                      fill
                      sizes="(max-width: 640px) 240px, 288px"
                      loading="eager"
                      fetchPriority="high"
                      className="object-cover object-top"
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-200 to-slate-300 text-slate-600">
                      <span className="font-jakarta text-4xl font-extrabold text-indigo-700">
                        PK
                      </span>
                      <span className="mt-1 text-xs font-medium">Add prem-photo.jpg</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 3 Key Recruiter Highlights */}
            <div className="mt-8 grid w-full grid-cols-3 gap-3 sm:gap-4">
              {PROFILE.highlights.map((item) => (
                <div
                  key={item.label}
                  className="neu-pressed flex flex-col items-center justify-center rounded-2xl px-2 py-3.5 text-center"
                >
                  <span className="font-jakarta text-lg font-extrabold text-indigo-700 sm:text-xl">
                    {item.value}
                  </span>
                  <span className="mt-1 text-[11px] font-medium leading-tight text-slate-600 sm:text-xs">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}