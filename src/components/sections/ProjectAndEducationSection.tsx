"use client";

import React from "react";
import { Sparkles, GraduationCap } from "lucide-react";
import { PROJECTS, PROFILE } from "@/data/profile";
import { NeuReveal } from "@/components/motion/MotionPrimitives";

export function ProjectAndEducationSection() {
  const project = PROJECTS[0];

  return (
    <section
      id="projects"
      aria-labelledby="featured-work-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <NeuReveal>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Featured AI Project Card */}
          <article className="neu-flat flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-8">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="neu-pressed flex h-9 w-9 items-center justify-center rounded-xl text-indigo-700">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="text-xs font-bold uppercase tracking-widest text-indigo-700">
                  Featured Engineering Project
                </p>
              </div>

              <h2
                id="featured-work-heading"
                className="mt-3 font-jakarta text-xl font-extrabold text-slate-900 sm:text-2xl"
              >
                {project.title}
              </h2>
              <p className="mt-1 text-xs font-semibold text-slate-500">
                {project.subtitle}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                {project.summary}
              </p>

              <ul className="mt-4 space-y-2">
                {project.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="neu-pressed rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-700"
                >
                  {t}
                </span>
              ))}
            </div>
          </article>

          {/* Education & Credentials Card */}
          <aside
            aria-label="Education"
            className="neu-flat flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-4"
          >
            <div>
              <div className="flex items-center gap-2.5">
                <span className="neu-pressed flex h-9 w-9 items-center justify-center rounded-xl text-indigo-700">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="text-xs font-bold uppercase tracking-widest text-indigo-700">
                  Education
                </p>
              </div>

              <h3 className="mt-4 font-jakarta text-lg font-bold text-slate-900">
                {PROFILE.education.degree}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-slate-600">
                {PROFILE.education.institution}
              </p>
              <span className="neu-sm mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold text-indigo-700">
                {PROFILE.education.period}
              </span>
            </div>

            <div className="neu-pressed mt-6 rounded-2xl p-4">
              <p className="text-xs font-semibold text-slate-700">Recognition</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Recipient of the <strong className="text-slate-800">Mindtree Crest Award</strong> for top-performing engineering delivery.
              </p>
            </div>
          </aside>
        </div>
      </NeuReveal>
    </section>
  );
}