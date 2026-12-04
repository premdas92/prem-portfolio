"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Briefcase, ChevronDown, Building2, Layers, FolderKanban } from "lucide-react";
import { EXPERIENCES } from "@/data/profile";
import { NeuReveal } from "@/components/motion/MotionPrimitives";

export function ExperienceSection() {
  const [expandedIds, setExpandedIds] = useState<string[]>([EXPERIENCES[0].id]);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <NeuReveal>
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-700">
              Career Track Record
            </p>
            <h2
              id="experience-heading"
              className="mt-1 font-jakarta text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl"
            >
              Enterprise Engineering Experience
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600 sm:text-right">
            Select any role card to inspect project-level deliverables, enterprise domains, and core tech stacks.
          </p>
        </div>
      </NeuReveal>

      <div className="relative space-y-6">
        {EXPERIENCES.map((exp, index) => {
          const isExpanded = expandedIds.includes(exp.id);
          const panelId = `exp-panel-${exp.id}`;
          const headerId = `exp-header-${exp.id}`;

          return (
            <NeuReveal key={exp.id} delay={index * 0.08}>
              <article className="neu-flat overflow-hidden rounded-3xl transition-shadow duration-300">
                {/* Interactive Accordion Header */}
                <button
                  id={headerId}
                  type="button"
                  onClick={() => toggleItem(exp.id)}
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  className="flex w-full flex-col gap-4 p-6 text-left sm:flex-row sm:items-center sm:justify-between sm:p-8 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-indigo-600"
                >
                  <div className="flex items-start gap-4">
                    <div className="neu-pressed mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-indigo-700">
                      <Briefcase className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-jakarta text-lg font-bold text-slate-900 sm:text-xl">
                          {exp.role}
                        </h3>
                        <span className="neu-sm rounded-full px-3 py-0.5 text-xs font-semibold text-indigo-700">
                          {exp.period}
                        </span>
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-slate-600">
                        <span className="inline-flex items-center gap-1.5">
                          <Building2 className="h-4 w-4 text-slate-500" aria-hidden="true" />
                          {exp.company} • {exp.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Layers className="h-4 w-4 text-slate-500" aria-hidden="true" />
                          {exp.domain}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Expand / Collapse Indicator */}
                  <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t border-slate-300/50 sm:border-none">
                    <span className="text-xs font-semibold text-slate-500 sm:sr-only">
                      {isExpanded ? "Hide impact details" : "View impact details"}
                    </span>
                    <span
                      className={`neu-button flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition-transform duration-300 ${
                        isExpanded ? "rotate-180 text-indigo-700" : ""
                      }`}
                    >
                      <ChevronDown className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                </button>

                {/* Expandable Details Region */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={headerId}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { height: "auto", opacity: 1 }
                      }
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-slate-300/60 px-6 pt-5 pb-7 sm:px-8 sm:pb-8">
                        <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                          {exp.summary}
                        </p>

                        {/* Named Enterprise Projects (e.g., Nagarro & Mindtree) */}
                        {exp.projects && exp.projects.length > 0 && (
                          <div className="mt-5 space-y-4">
                            {exp.projects.map((proj) => (
                              <div
                                key={proj.name}
                                className="neu-pressed rounded-2xl p-5 sm:p-6"
                              >
                                <div className="flex items-start gap-2.5">
                                  <FolderKanban
                                    className="mt-0.5 h-4 w-4 shrink-0 text-indigo-700"
                                    aria-hidden="true"
                                  />
                                  <h4 className="font-jakarta text-sm font-bold text-slate-900 sm:text-base">
                                    {proj.name}
                                  </h4>
                                </div>

                                <ul className="mt-3.5 space-y-2.5">
                                  {proj.highlights.map((point, i) => (
                                    <li
                                      key={i}
                                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]"
                                    >
                                      <span
                                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600"
                                        aria-hidden="true"
                                      />
                                      <span>{point}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Standard Role Bullet Points (for roles without sub-project headings) */}
                        {exp.highlights && exp.highlights.length > 0 && (
                          <ul className="mt-4 space-y-2.5">
                            {exp.highlights.map((point, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]"
                              >
                                <span
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600"
                                  aria-hidden="true"
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {/* Tech Stack Pills */}
                        <div className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
                          {exp.tech.map((techItem) => (
                            <span
                              key={techItem}
                              className="neu-sm rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-700"
                            >
                              {techItem}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            </NeuReveal>
          );
        })}
      </div>
    </section>
  );
}