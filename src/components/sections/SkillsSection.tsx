"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/profile";
import { NeuReveal } from "@/components/motion/MotionPrimitives";

export function SkillsSection() {
  const [activeTabId, setActiveTabId] = useState<string>(SKILL_CATEGORIES[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();

  const activeCategory =
    SKILL_CATEGORIES.find((cat) => cat.id === activeTabId) ?? SKILL_CATEGORIES[0];

  // WAI-ARIA keyboard support for horizontal tablist
  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = SKILL_CATEGORIES.length;
    let nextIndex: number | null = null;

    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % count;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (index - 1 + count) % count;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const nextCategory = SKILL_CATEGORIES[nextIndex];
      setActiveTabId(nextCategory.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const getBadgeStyle = (level: "Core" | "Advanced" | "Proficient") => {
    switch (level) {
      case "Core":
        return "text-indigo-700 bg-indigo-50/70 border-indigo-200/80";
      case "Advanced":
        return "text-slate-700 bg-slate-200/60 border-slate-300/80";
      case "Proficient":
        return "text-slate-600 bg-transparent border-slate-300/70";
    }
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <NeuReveal>
        <div className="neu-flat rounded-[2rem] p-6 sm:p-10 lg:p-12">
          {/* Header & Full-Width Tab Controls */}
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-700">
                Technical Capabilities
              </p>
              <h2
                id="skills-heading"
                className="mt-1 font-jakarta text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
              >
                Skills
              </h2>
            </div>

            {/* Full-Width Accessible Neomorphic Tablist */}
            <div
              role="tablist"
              aria-label="Skill categories"
              className="neu-pressed grid w-full grid-cols-1 gap-2 rounded-2xl p-2 sm:grid-cols-2 lg:grid-cols-4"
            >
              {SKILL_CATEGORIES.map((category, index) => {
                const isSelected = category.id === activeTabId;

                return (
                  <button
                    key={category.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`tab-${category.id}`}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    aria-controls={`tabpanel-${category.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveTabId(category.id)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className={`relative w-full cursor-pointer rounded-xl px-4 py-3 text-center text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
                      isSelected
                        ? "text-indigo-700"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="activeSkillTab"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 30 }
                        }
                        className="neu-sm absolute inset-0 rounded-xl"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{category.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Tab Panel — Dynamic Flowing Skill Pills */}
          <div
            id={`tabpanel-${activeCategory.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeCategory.id}`}
            tabIndex={0}
            className="mt-8 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap gap-3.5 sm:gap-4"
              >
                {activeCategory.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="neu-sm inline-flex items-center gap-3 rounded-2xl px-4 py-3.5 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-indigo-600"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-semibold text-slate-800">
                        {skill.name}
                      </span>
                    </div>

                    <span
                      className={`shrink-0 rounded-lg border px-2.5 py-0.5 text-[11px] font-semibold ${getBadgeStyle(
                        skill.level
                      )}`}
                    >
                      {skill.level}
                    </span>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </NeuReveal>
    </section>
  );
}