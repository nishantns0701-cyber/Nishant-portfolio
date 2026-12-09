"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, TrendingUp } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/motion/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion || !timelineRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 75%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );
    }, timelineRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="experience"
      className="relative py-24 sm:py-32 bg-[#05070e] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full bg-purple-600/12 blur-[120px]"
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Career Trajectory"
          title="Professional"
          highlight="Experience"
          description="Proven execution across paid media optimization, technical SEO audits, competitor intelligence, and multi-client organic growth."
        />

        <div ref={timelineRef} className="relative pl-6 sm:pl-12">
          {/* Vertical Timeline Track */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-4 top-2 bottom-2 w-[2px] bg-white/10 rounded-full"
          />
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute left-2 sm:left-4 top-2 bottom-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-blue-500 via-purple-500 to-cyan-400 shadow-[0_0_16px_rgba(59,130,246,0.7)]"
          />

          <div className="space-y-12">
            {EXPERIENCES.map((exp, index) => (
              <Reveal key={exp.id} delay={index * 0.12}>
                <div className="relative">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] sm:-left-[38px] top-7 flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                      exp.current
                        ? "border-cyan-400 bg-[#05070e] shadow-[0_0_18px_rgba(34,211,238,0.8)]"
                        : "border-purple-400 bg-[#05070e] shadow-[0_0_14px_rgba(168,85,247,0.6)]"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        exp.current ? "bg-cyan-400 animate-pulse" : "bg-purple-400"
                      }`}
                    />
                  </span>

                  <motion.article
                    whileHover={
                      prefersReducedMotion ? undefined : { y: -4 }
                    }
                    transition={{ duration: 0.25 }}
                    className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8"
                  >
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 mb-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/12 px-3 py-1 text-xs font-mono text-blue-200">
                            <Briefcase className="h-3.5 w-3.5 text-blue-400" />
                            {exp.company}
                          </span>
                          {exp.current && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-mono text-emerald-300">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              Current Role
                            </span>
                          )}
                        </div>
                        <h3 className="font-display text-2xl sm:text-[1.7rem] font-bold text-white">
                          {exp.role}
                        </h3>
                      </div>

                      <div className="inline-flex items-center gap-2 self-start md:self-center rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-xs sm:text-sm font-mono text-cyan-300">
                        <Calendar className="h-4 w-4 text-cyan-400" />
                        {exp.period}
                      </div>
                    </div>

                    <p className="mt-5 text-slate-300 text-sm sm:text-base leading-relaxed">
                      {exp.summary}
                    </p>

                    {/* Resume-Reported Outcomes Highlight Row */}
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      {exp.outcomes.map((outcome) => (
                        <div
                          key={outcome.label}
                          className="rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/10 via-purple-500/8 to-transparent p-4"
                        >
                          <div className="flex items-center gap-2">
                            <TrendingUp className="h-4 w-4 text-cyan-400 shrink-0" />
                            <span className="font-display text-2xl font-bold text-white">
                              {outcome.metric}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-300">
                            {outcome.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Responsibilities List */}
                    <div className="mt-7">
                      <p className="text-xs font-mono uppercase tracking-[0.18em] text-slate-400 mb-3.5">
                        Key Responsibilities &amp; Execution
                      </p>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {exp.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                          >
                            <CheckCircle2 className="h-4 w-4 text-blue-400 shrink-0 mt-1" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.article>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
