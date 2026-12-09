"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { LinkedInIcon } from "@/components/icons/BrandIcons";
import { PERSONAL_INFO } from "@/data/portfolio";
import {
  MagneticWrapper,
  Reveal,
  SectionHeading,
} from "@/components/motion/MotionPrimitives";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-[#05070e] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 h-[420px] w-[720px] rounded-full bg-gradient-to-r from-blue-600/20 via-purple-600/18 to-cyan-500/15 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Have a Project in Mind?"
          highlight="Let’s Grow Together."
          description="Available for digital marketing executive roles, freelance SEO engagements, Google Ads & Meta Ads audits, and growth strategy collaborations."
        />

        <Reveal>
          <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div>
                <p className="font-display text-xl sm:text-2xl font-bold text-white">
                  {PERSONAL_INFO.name}
                </p>
                <p className="text-sm text-cyan-300 font-mono mt-0.5">
                  {PERSONAL_INFO.shortTitle}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Fast Response
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 border border-blue-400/30 text-blue-300">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono uppercase text-slate-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="block truncate text-sm font-medium text-white hover:text-cyan-300"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400/45 hover:text-cyan-300 cursor-pointer"
                >
                  {copied ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <a
                href={PERSONAL_INFO.phoneHref}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 hover:border-purple-400/40 transition-colors"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 border border-purple-400/30 text-purple-300">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-mono uppercase text-slate-400">
                    Phone
                  </p>
                  <p className="text-sm font-medium text-white">
                    {PERSONAL_INFO.phone}
                  </p>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 hover:border-cyan-400/40 transition-colors"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 border border-cyan-400/30 text-cyan-300">
                  <LinkedInIcon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-mono uppercase text-slate-400">
                    LinkedIn
                  </p>
                  <p className="text-sm font-medium text-white truncate">
                    linkedin.com/in/nishant-sharma-2ab610415
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 border border-indigo-400/30 text-indigo-300">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-mono uppercase text-slate-400">
                    Location
                  </p>
                  <p className="text-sm font-medium text-white">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <MagneticWrapper className="w-full">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(59,130,246,0.35)] hover:brightness-110 transition"
                >
                  <Mail className="h-4 w-4" />
                  Email Me
                </a>
              </MagneticWrapper>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-3.5 text-xs sm:text-sm font-semibold text-white hover:border-blue-400/50 hover:bg-blue-500/10 transition"
              >
                <LinkedInIcon className="h-4 w-4 text-blue-400" />
                Connect on LinkedIn
              </a>

              <a
                href={PERSONAL_INFO.resumeUrl}
                download="Nishant-Sharma-Resume.pdf"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-3.5 text-xs sm:text-sm font-semibold text-white hover:border-cyan-400/50 hover:bg-cyan-500/10 transition"
              >
                <Download className="h-4 w-4 text-cyan-400" />
                Download Resume
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
