"use client";

import React, { useState, useEffect } from "react";
import { Download, Menu, X } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { PROFILE } from "@/data/profile";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    if (mobileMenuOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#e6ebf1]/90 py-3 backdrop-blur-md shadow-[0_6px_16px_rgba(197,204,212,0.65)]"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Monogram / Brand */}
        <a
          href="#about"
          aria-label={`${PROFILE.name} - Back to top`}
          className="neu-button group flex items-center gap-2.5 rounded-2xl px-3 py-2 sm:gap-3 sm:px-3.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
        >
          <span className="neu-pressed flex h-8 w-8 items-center justify-center rounded-xl font-jakarta text-sm font-bold text-indigo-700">
            PK
          </span>
          <span className="font-jakarta text-sm font-bold tracking-tight text-slate-800 sm:text-base">
            {PROFILE.name}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-2">
          <div className="neu-pressed flex items-center gap-1 rounded-2xl p-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-xl px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-[#e6ebf1] hover:text-indigo-700 hover:shadow-[3px_3px_6px_#c5ccd4,-3px_-3px_6px_#ffffff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>

        {/* Resume CTA (Visible on Mobile & Desktop) + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            aria-label="Download Resume PDF"
            className="neu-button inline-flex items-center gap-1.5 rounded-2xl px-3.5 py-2.5 text-xs font-semibold text-indigo-700 sm:gap-2 sm:px-4 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Resume</span>
          </a>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="neu-button inline-flex h-11 w-11 items-center justify-center rounded-2xl text-slate-700 md:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mx-4 mt-3 md:hidden"
          >
            <div className="neu-flat flex flex-col gap-2 rounded-3xl p-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-2xl px-4 py-3 text-base font-medium text-slate-700 transition-colors hover:bg-slate-200/50 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-indigo-600"
                >
                  {link.label}
                </a>
              ))}

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-4 py-3 text-base font-semibold text-white shadow-[6px_6px_12px_#c5ccd4,-6px_-6px_12px_#ffffff] transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
} 