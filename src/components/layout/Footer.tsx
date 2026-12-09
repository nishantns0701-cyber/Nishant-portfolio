"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { LinkedInIcon } from "@/components/icons/BrandIcons";
import { PERSONAL_INFO, withBasePath } from "@/data/portfolio";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#04060c] pt-14 pb-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 bg-gradient-to-r from-transparent via-blue-500/60 to-transparent"
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/8">
          <div>
            <div className="mb-4">
              <span className="relative inline-flex h-20 w-[152px] items-center justify-center">
                <Image
                  src={withBasePath("/images/brand/ns-logo.png")}
                  alt="Nishant Sharma Logo"
                  width={304}
                  height={167}
                  className="h-full w-full object-contain drop-shadow-[0_4px_18px_rgba(59,130,246,0.3)]"
                />
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Turning digital strategies into measurable growth across SEO, Google
              Ads, Meta Ads, and data-driven performance marketing.
            </p>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="font-mono text-xs uppercase tracking-widest text-slate-500 mb-3">
              Navigation
            </p>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-slate-300">
              <Link href="/#about" className="hover:text-cyan-300 transition-colors">
                About Me
              </Link>
              <Link
                href="/#experience"
                className="hover:text-cyan-300 transition-colors"
              >
                Experience
              </Link>
              <Link href="/#skills" className="hover:text-cyan-300 transition-colors">
                Skills &amp; Tools
              </Link>
              <Link
                href="/case-studies"
                className="hover:text-cyan-300 transition-colors"
              >
                Case Studies
              </Link>
              <Link
                href="/#certifications"
                className="hover:text-cyan-300 transition-colors"
              >
                Certifications
              </Link>
              <Link
                href="/#contact"
                className="hover:text-cyan-300 transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>

          <div className="space-y-3 text-sm">
            <p className="font-mono text-xs uppercase tracking-widest text-slate-500 mb-3">
              Direct Connect
            </p>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="flex items-center gap-2.5 text-slate-300 hover:text-cyan-300 transition-colors"
            >
              <Mail className="h-4 w-4 text-blue-400 shrink-0" />
              <span className="truncate">{PERSONAL_INFO.email}</span>
            </a>
            <a
              href={PERSONAL_INFO.phoneHref}
              className="flex items-center gap-2.5 text-slate-300 hover:text-cyan-300 transition-colors"
            >
              <Phone className="h-4 w-4 text-purple-400 shrink-0" />
              <span>{PERSONAL_INFO.phone}</span>
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-slate-300 hover:text-cyan-300 transition-colors"
            >
              <LinkedInIcon className="h-4 w-4 text-cyan-400 shrink-0" />
              <span>LinkedIn Profile</span>
            </a>
            <p className="flex items-center gap-2.5 text-slate-400">
              <MapPin className="h-4 w-4 text-slate-500 shrink-0" />
              <span>{PERSONAL_INFO.location}</span>
            </p>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            &copy; 2026 {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-white"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
