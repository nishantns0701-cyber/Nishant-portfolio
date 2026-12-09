"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Award,
  CheckCircle2,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  type CertificationItem,
} from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/motion/MotionPrimitives";

const ISSUER_STYLES: Record<CertificationItem["issuer"], string> = {
  Semrush: "border-orange-400/35 bg-orange-500/12 text-orange-300",
  Google: "border-blue-400/35 bg-blue-500/12 text-blue-300",
  HubSpot: "border-amber-400/35 bg-amber-500/12 text-amber-300",
};

export function CertificationsAndEducationSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="certifications"
      className="relative py-24 sm:py-32 bg-[#05070e] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-24">
        {/* Certifications */}
        <div>
          <SectionHeading
            eyebrow="Verified Credentials"
            title="Industry"
            highlight="Certifications"
            description="Certified across technical SEO, local search, content marketing, Google Analytics, and Google Search & Display Ads."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CERTIFICATIONS.map((cert, idx) => (
              <Reveal key={cert.id} delay={idx * 0.04}>
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.22 }}
                  className="group h-full glass-panel glass-panel-hover rounded-2xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-mono font-semibold ${
                          ISSUER_STYLES[cert.issuer]
                        }`}
                      >
                        <Award className="h-3.5 w-3.5" />
                        {cert.issuer}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">
                        {cert.category}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-white group-hover:text-cyan-200 transition-colors">
                      {cert.title}
                    </h3>

                    {cert.certificateId && (
                      <p className="mt-2 text-xs font-mono text-slate-400">
                        ID: {cert.certificateId}
                        {cert.issueOrExpiry ? ` · ${cert.issueOrExpiry}` : ""}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-white/8 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs text-emerald-300">
                      <ShieldCheck className="h-4 w-4" />
                      Resume Verified
                    </span>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Education Timeline */}
        <div id="education">
          <SectionHeading
            eyebrow="Academic Foundation"
            title="Education &"
            highlight="Training"
            description="Combining formal business administration studies with specialized digital media marketing training."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EDUCATION.map((edu, idx) => (
              <Reveal key={edu.id} delay={idx * 0.1}>
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  className="h-full glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-purple-400/30 bg-purple-500/15 text-purple-300">
                        <GraduationCap className="h-5 w-5" />
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs font-mono text-cyan-300">
                          {edu.period}
                        </span>
                        <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-mono text-emerald-300">
                          {edu.status}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base font-medium text-blue-300">
                      {edu.institution}
                    </p>
                  </div>

                  <ul className="mt-5 pt-4 border-t border-white/10 space-y-2">
                    {edu.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                      >
                        <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-1" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
