"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Globe2, Languages, Sparkles } from "lucide-react";
import { ABOUT_CONTENT, PERSONAL_INFO } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/motion/MotionPrimitives";

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-[#060913] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-3/4 bg-gradient-to-r from-transparent via-blue-500/35 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={ABOUT_CONTENT.eyebrow}
          title="Analytical Precision Meets"
          highlight="Creative Growth Strategy"
          description="Building measurable organic visibility, high-converting paid acquisition funnels, and data-backed marketing systems."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Split Left: Portrait + Floating Metric Tiles */}
          <Reveal className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-blue-500/20 via-purple-500/15 to-cyan-500/20 blur-xl"
              />
              <div className="relative glass-panel rounded-3xl p-4 sm:p-5">
                <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0b1122]">
                  <Image
                    src={PERSONAL_INFO.profileImage}
                    alt="Nishant Sharma Portrait"
                    fill
                    sizes="(max-width: 1024px) 90vw, 420px"
                    className="object-cover object-top"
                  />
                </div>

                {/* 2x2 Floating Resume Highlight Mini-Cards */}
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {ABOUT_CONTENT.floatingStats.map((stat, idx) => (
                    <motion.div
                      key={stat.label}
                      whileHover={
                        prefersReducedMotion ? undefined : { y: -3, scale: 1.02 }
                      }
                      transition={{ duration: 0.2 }}
                      className="rounded-2xl border border-white/8 bg-white/[0.03] p-3.5 hover:border-blue-400/35 transition-colors"
                    >
                      <p
                        className={`font-display text-xl font-bold ${
                          idx === 0
                            ? "text-blue-400"
                            : idx === 1
                            ? "text-cyan-400"
                            : idx === 2
                            ? "text-purple-400"
                            : "text-indigo-300"
                        }`}
                      >
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Split Right: Updated Resume Narrative + Keyword Matrix */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal delay={0.1}>
              <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-purple-300">
                  <Sparkles className="h-4 w-4 text-purple-400" />
                  Executive Profile
                </div>

                <div className="space-y-4 text-slate-300 text-base sm:text-[17px] leading-relaxed">
                  {ABOUT_CONTENT.paragraphs.map((paragraph, i) => (
                    <p key={i}>
                      {paragraph
                        .split(
                          /(SEO|paid advertising|Neptune India Limited|Google Ads|technical audits|analytics reporting|online visibility)/g
                        )
                        .map((part, partIdx) => {
                          const highlighted = [
                            "SEO",
                            "paid advertising",
                            "Neptune India Limited",
                            "Google Ads",
                            "technical audits",
                            "analytics reporting",
                            "online visibility",
                          ].includes(part);
                          return highlighted ? (
                            <span
                              key={partIdx}
                              className="font-semibold text-cyan-300"
                            >
                              {part}
                            </span>
                          ) : (
                            <React.Fragment key={partIdx}>{part}</React.Fragment>
                          );
                        })}
                    </p>
                  ))}
                </div>

                {/* Highlighted Keyword Chips */}
                <div className="pt-3 border-t border-white/10">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                    Core Focus Areas
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {ABOUT_CONTENT.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/25 bg-blue-500/10 px-3.5 py-1.5 text-xs font-medium text-blue-200 transition hover:border-cyan-400/50 hover:bg-cyan-500/15"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" />
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Languages & Location Bar */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap gap-6 text-sm text-slate-400">
                  <div className="flex items-center gap-2">
                    <Languages className="h-4 w-4 text-purple-400" />
                    <span>
                      Languages:{" "}
                      <strong className="font-medium text-slate-200">
                        {PERSONAL_INFO.languages.join(" · ")}
                      </strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe2 className="h-4 w-4 text-blue-400" />
                    <span>
                      Current Role:{" "}
                      <strong className="font-medium text-slate-200">
                        {PERSONAL_INFO.currentCompany}
                      </strong>
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
