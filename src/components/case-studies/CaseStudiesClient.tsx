"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  FileBarChart2,
  Globe2,
  Layers,
  Mail,
  MapPin,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  Wrench,
  X,
} from "lucide-react";
import {
  GoogleAnalytics4Icon,
  GoogleSearchConsoleIcon,
} from "@/components/icons/BrandIcons";
import {
  ALL_CASE_STUDIES,
  NEPTUNE_CASE_STUDIES,
  NEPTUNE_COMBINED_PERFORMANCE,
  NEPTUNE_CUSTOM_TOOLS,
  YRC_CASE_STUDIES,
  type CaseStudyItem,
} from "@/data/case-studies";
import { PERSONAL_INFO } from "@/data/portfolio";
import {
  MagneticWrapper,
  Reveal,
  SectionHeading,
  TiltCard,
} from "@/components/motion/MotionPrimitives";

function MetricCounter({
  target,
  decimals = 0,
  prefix = "",
  suffix = "",
  formatThousands = false,
}: {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  formatThousands?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;
    const duration = 1100;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(target * eased);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, prefersReducedMotion, target]);

  const current = prefersReducedMotion ? target : val;
  const formatted =
    decimals > 0
      ? current.toFixed(decimals)
      : formatThousands
      ? Math.round(current).toLocaleString("en-US")
      : Math.round(current).toString();

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

function CaseStudyCard({
  study,
  onOpen,
  index,
}: {
  study: CaseStudyItem;
  onOpen: (study: CaseStudyItem) => void;
  index: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const isInternational = study.scope === "International Client";
  const isNeptune = study.section === "neptune";

  return (
    <Reveal delay={index * 0.06} className="h-full">
      <TiltCard className="h-full rounded-3xl">
        <article
          className={`group h-full glass-panel glass-panel-hover rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden ${
            isInternational
              ? "border-cyan-400/35 bg-gradient-to-br from-blue-950/45 via-[#0b1022]/85 to-purple-950/35"
              : isNeptune
              ? "border-blue-400/30 bg-gradient-to-br from-slate-900/80 via-[#0a1020]/90 to-indigo-950/35"
              : ""
          }`}
        >
          <div className="relative z-10">
            {/* Top Scope & Industry Row */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-mono font-semibold ${
                  isInternational
                    ? "border-cyan-400/45 bg-cyan-500/15 text-cyan-200"
                    : isNeptune
                    ? "border-blue-400/40 bg-blue-500/15 text-blue-200"
                    : "border-purple-400/35 bg-purple-500/12 text-purple-200"
                }`}
              >
                {isInternational ? (
                  <Globe2 className="h-3.5 w-3.5 text-cyan-300" />
                ) : isNeptune ? (
                  <Building2 className="h-3.5 w-3.5 text-blue-300" />
                ) : (
                  <MapPin className="h-3.5 w-3.5 text-purple-300" />
                )}
                {study.scope}
              </span>

              <span className="text-[11px] font-mono text-slate-400 truncate max-w-[230px]">
                {study.industry}
              </span>
            </div>

            {/* Company Logo + Role Badge (for Neptune separate domain cards) */}
            {study.logo && (
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <div className="rounded-xl bg-white/95 px-3 py-1.5 shadow-sm">
                  <Image
                    src={study.logo}
                    alt={study.logoAlt || `${study.clientName} logo`}
                    width={160}
                    height={40}
                    className="h-7 w-auto object-contain"
                  />
                </div>
                {study.roleTitle && (
                  <span className="rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-mono text-cyan-200">
                    {study.roleTitle}
                  </span>
                )}
              </div>
            )}

            {/* Client Heading */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                  {study.clientName}
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-medium text-blue-300">
                  {study.tagline}
                </p>
              </div>
              <a
                href={study.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${study.clientName} website`}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-300 hover:border-cyan-400/50 hover:text-cyan-300 transition"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            {/* Overview */}
            <p className="mt-4 text-sm text-slate-300 leading-relaxed line-clamp-3">
              {study.projectOverview}
            </p>

            {/* Special Highlight Banner (e.g. Neo Hospital 5 pages/day or Alleaz international) */}
            {study.specialHighlight && (
              <div className="mt-4 rounded-2xl border border-emerald-400/25 bg-emerald-500/10 p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  {study.specialHighlight.title}
                </p>
                <p className="mt-1 text-xs text-slate-200 leading-relaxed">
                  {study.specialHighlight.description}
                </p>
              </div>
            )}

            {/* Individual Domain Metrics (Impressions, Clicks, CTR) */}
            <div className="mt-5 grid grid-cols-3 gap-2.5">
              {study.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5"
                >
                  <p className="font-display text-sm sm:text-base font-bold text-cyan-300">
                    {metric.value}
                  </p>
                  <p className="text-[11px] text-slate-400 truncate">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Verified Performance Marketing Highlights (e.g. Neptune India verified campaign achievements) */}
            {study.verifiedHighlights && study.verifiedHighlights.length > 0 && (
              <div className="mt-4 rounded-2xl border border-blue-400/25 bg-blue-500/8 p-3.5">
                <p className="text-[11px] font-mono uppercase tracking-wider text-blue-200 mb-2">
                  Verified Paid Campaign Highlights
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {study.verifiedHighlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-lg bg-[#070b16]/75 border border-white/8 px-2.5 py-2"
                    >
                      <p className="font-display text-sm font-bold text-emerald-300">
                        {item.value}
                      </p>
                      <p className="text-[10px] text-slate-300 leading-tight">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Categorized Scope Preview (for Neptune cards so separate SEO scopes are immediately clear) */}
            {study.categorizedResponsibilities && (
              <div className="mt-4 space-y-2 border-t border-white/8 pt-4">
                <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Dedicated SEO &amp; Marketing Scope
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {study.categorizedResponsibilities.slice(0, 4).map((group) => (
                    <div
                      key={group.category}
                      className="rounded-xl border border-white/8 bg-white/[0.02] px-3 py-2"
                    >
                      <p className="text-xs font-semibold text-cyan-200">
                        {group.category}
                      </p>
                      <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                        {group.items[0]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Work Tags */}
            <div className="mt-5 flex flex-wrap gap-2">
              {study.workTags.slice(0, 5).map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-mono text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Card Footer Actions */}
          <div className="relative z-10 mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <motion.button
              type="button"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              onClick={() => onOpen(study)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_0_20px_rgba(59,130,246,0.28)] transition hover:brightness-110 cursor-pointer"
            >
              <Eye className="h-4 w-4" />
              View Case Study
            </motion.button>

            <a
              href={study.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300 hover:underline"
            >
              Visit Website ({study.websiteDisplay})
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </article>
      </TiltCard>
    </Reveal>
  );
}

export function CaseStudiesClient() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedStudy, setSelectedStudy] = useState<CaseStudyItem | null>(
    null
  );
  const [activeSiteAuditorModule, setActiveSiteAuditorModule] = useState<string>(
    "seo-site-audit"
  );
  const [domainFilter, setDomainFilter] = useState<
    "all" | "yrc" | "neptune"
  >("all");

  const internationalStudies = YRC_CASE_STUDIES.filter(
    (s) => s.scope === "International Client"
  );
  const domesticStudies = YRC_CASE_STUDIES.filter(
    (s) => s.scope === "Domestic Client"
  );

  const openStudy = (study: CaseStudyItem) => {
    setSelectedStudy(study);
  };

  const closeStudy = () => {
    setSelectedStudy(null);
  };

  const stepStudy = (dir: 1 | -1) => {
    if (!selectedStudy) return;
    const idx = ALL_CASE_STUDIES.findIndex((s) => s.id === selectedStudy.id);
    const nextIdx =
      (idx + dir + ALL_CASE_STUDIES.length) % ALL_CASE_STUDIES.length;
    setSelectedStudy(ALL_CASE_STUDIES[nextIdx]);
  };

  useEffect(() => {
    if (!selectedStudy) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedStudy(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedStudy]);

  return (
    <main id="main-content" className="relative">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 sm:pt-36 sm:pb-24 overflow-hidden bg-[#05070e]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cyber-grid opacity-70 [-webkit-mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 h-[360px] w-[360px] rounded-full bg-blue-600/18 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 right-1/5 h-[340px] w-[340px] rounded-full bg-purple-600/16 blur-[120px]"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-xs font-mono text-slate-300 hover:border-cyan-400/45 hover:text-cyan-200 transition mb-6"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-cyan-400" />
              Back to Portfolio Home
            </Link>

            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-[0.2em] text-cyan-300 mb-5">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
                Digital Marketing Case Studies
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-white leading-[1.09]">
                Driving Digital Growth Through{" "}
                <span className="text-gradient-animated">
                  SEO &amp; Performance Marketing
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-3xl">
                Explore my professional experience in managing SEO strategies,
                performance marketing campaigns, website optimization, and lead
                generation for international and domestic businesses.
              </p>

              {/* Quick Section Navigation & Filter Controls */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <MagneticWrapper>
                  <a
                    href="#neptune-experience"
                    onClick={() => setDomainFilter("all")}
                    className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(59,130,246,0.35)] hover:brightness-110 transition"
                  >
                    Current Experience: Neptune
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </MagneticWrapper>

                <MagneticWrapper>
                  <a
                    href="#yrc-experience"
                    onClick={() => setDomainFilter("all")}
                    className="inline-flex items-center gap-2 rounded-2xl border border-cyan-400/35 bg-cyan-500/10 px-6 py-3.5 text-sm font-semibold text-cyan-200 hover:bg-cyan-500/20 transition"
                  >
                    Previous Experience: YRC
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </MagneticWrapper>

                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download="Nishant-Sharma-Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-slate-200 hover:border-white/30 hover:text-white transition"
                >
                  <Download className="h-4 w-4 text-cyan-400" />
                  Download Resume
                </a>
              </div>
            </div>
          </Reveal>

          {/* Summary Telemetry Bar */}
          <Reveal delay={0.12}>
            <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="glass-panel rounded-2xl p-5">
                <p className="font-display text-2xl sm:text-3xl font-bold text-gradient-animated">
                  7
                </p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-white">
                  Client &amp; Domain Case Studies
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  2 Neptune companies + 5 YRC clients
                </p>
              </div>
              <div className="glass-panel rounded-2xl p-5">
                <p className="font-display text-2xl sm:text-3xl font-bold text-cyan-300">
                  30 MQLs/mo
                </p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-white">
                  International LinkedIn Ads
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  7 closures/mo · ~$6,000 ad spend
                </p>
              </div>
              <div className="glass-panel rounded-2xl p-5">
                <p className="font-display text-2xl sm:text-3xl font-bold text-blue-300">
                  473,000+
                </p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-white">
                  Combined 3-Mo Impressions
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Neptune Group (11,410+ clicks)
                </p>
              </div>
              <div className="glass-panel rounded-2xl p-5">
                <p className="font-display text-2xl sm:text-3xl font-bold text-purple-300">
                  5 Pages/Day
                </p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-white">
                  Neo Hospital SEO Output
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Keyword-targeted landing pages
                </p>
              </div>
            </div>
          </Reveal>

          {/* Experience Filter Bar */}
          <div className="mt-10 flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 mr-1">
              View Section:
            </span>
            {(
              [
                { id: "all", label: "All Case Studies (7)" },
                { id: "neptune", label: "Current: Neptune Group (2)" },
                { id: "yrc", label: "Previous: YRC Clients (5)" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDomainFilter(tab.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                  domainFilter === tab.id
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                    : "border border-white/12 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Current Experience – Neptune Group Digital Marketing */}
      {domainFilter !== "yrc" && (
        <section
          id="neptune-experience"
          className="relative py-20 sm:py-28 bg-[#060913] border-t border-white/8 overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-24 h-[420px] w-[420px] rounded-full bg-blue-600/12 blur-[130px]"
          />

          <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHeading
              eyebrow="Current Experience · Sep 2026 – Present"
              title="Neptune Group"
              highlight="Digital Marketing"
              description="Digital Marketing Executive (September 2026 – Present): Managing separate SEO and Google Ads initiatives for Neptune India Limited and Neptune Automatic Pvt. Ltd."
            />

            {/* Two Separate Individual Company Case Study Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 mb-14">
              {NEPTUNE_CASE_STUDIES.map((study, idx) => (
                <CaseStudyCard
                  key={study.id}
                  study={study}
                  onOpen={openStudy}
                  index={idx}
                />
              ))}
            </div>

            {/* Separate Neptune Group Combined Organic Search Performance Overview (After Both Individual Case Studies) */}
            <Reveal>
              <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-blue-400/30 bg-gradient-to-br from-blue-950/35 via-[#0a0f20]/90 to-purple-950/30">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono text-emerald-300 mb-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {NEPTUNE_COMBINED_PERFORMANCE.reportingPeriod}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                      {NEPTUNE_COMBINED_PERFORMANCE.heading}
                    </h3>
                  </div>
                  <div className="text-xs font-mono text-cyan-300 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5">
                    neptuneindia.com + neptuneautomatic.com
                  </div>
                </div>

                {/* Comparison Table: Neptune India vs Neptune Automatic */}
                <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-[#060913]/75">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-xs font-mono uppercase tracking-wider text-slate-400">
                        <th className="py-3.5 px-4 sm:px-6">
                          Performance Metric
                        </th>
                        <th className="py-3.5 px-4 sm:px-6 text-right text-blue-300">
                          Neptune India
                        </th>
                        <th className="py-3.5 px-4 sm:px-6 text-right text-cyan-300">
                          Neptune Automatic
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/8 text-sm">
                      {NEPTUNE_COMBINED_PERFORMANCE.comparisonRows.map((row) => (
                        <tr key={row.metric} className="hover:bg-white/[0.02]">
                          <td className="py-3.5 px-4 sm:px-6 font-medium text-slate-200">
                            {row.metric}
                          </td>
                          <td className="py-3.5 px-4 sm:px-6 text-right font-display font-bold text-white">
                            {row.neptuneIndia}
                          </td>
                          <td className="py-3.5 px-4 sm:px-6 text-right font-display font-bold text-white">
                            {row.neptuneAutomatic}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Combined Performance Animated Counters */}
                <div className="mt-6">
                  <p className="text-xs font-mono uppercase tracking-[0.18em] text-cyan-300 mb-3">
                    Combined Performance
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    {NEPTUNE_COMBINED_PERFORMANCE.combinedMetrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-2xl border border-white/10 bg-[#060913]/85 p-5 text-center"
                      >
                        <p className="font-display text-3xl sm:text-4xl font-bold text-gradient-animated">
                          <MetricCounter
                            target={m.numericTarget}
                            decimals={m.decimals}
                            prefix={m.prefix ?? ""}
                            suffix={m.suffix}
                            formatThousands={m.decimals === 0}
                          />
                        </p>
                        <p className="mt-2 font-display text-sm font-semibold text-white">
                          {m.label}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {m.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-xs font-mono text-slate-400 text-center">
                    {NEPTUNE_COMBINED_PERFORMANCE.calculationNote}
                  </p>
                </div>

                {/* Tools & Platforms Used */}
                <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-xs font-mono uppercase tracking-[0.18em] text-slate-400">
                    Tools &amp; Platforms Used:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {NEPTUNE_COMBINED_PERFORMANCE.toolsUsed.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-xl border border-blue-400/25 bg-blue-500/10 px-3.5 py-1.5 text-xs font-mono text-blue-200"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Custom Digital Marketing Tools Development (Inside Neptune Group Section) */}
            <div id="custom-marketing-tools" className="mt-20 pt-16 border-t border-white/10">
              <SectionHeading
                eyebrow={NEPTUNE_CUSTOM_TOOLS.eyebrow}
                title="Custom Digital Marketing"
                highlight="Tools & Automation"
                description={NEPTUNE_CUSTOM_TOOLS.subtitle}
              />

              {/* Tool 1: Site Auditor (Prominent Full-Width Unified Platform Card) */}
              <Reveal className="mb-8">
                <article className="glass-panel rounded-3xl p-6 sm:p-8 border border-cyan-400/30 bg-gradient-to-br from-blue-950/35 via-[#0a0f20]/90 to-purple-950/25">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
                    <div className="max-w-3xl">
                      <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-500/12 px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.16em] text-cyan-200 mb-3">
                        <Code2 className="h-3.5 w-3.5 text-cyan-300" />
                        {NEPTUNE_CUSTOM_TOOLS.siteAuditor.badge}
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                        {NEPTUNE_CUSTOM_TOOLS.siteAuditor.name}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                        {NEPTUNE_CUSTOM_TOOLS.siteAuditor.description}
                      </p>
                    </div>

                    {/* Connected Integrations Pill */}
                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      <div className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2">
                        <GoogleSearchConsoleIcon className="h-5 w-5 shrink-0" />
                        <span className="text-xs font-mono text-slate-200">
                          Search Console
                        </span>
                      </div>
                      <div className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2">
                        <GoogleAnalytics4Icon className="h-5 w-5 shrink-0" />
                        <span className="text-xs font-mono text-slate-200">
                          Google Analytics 4
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Unified Architecture Label */}
                  <div className="mt-6 mb-4 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-mono uppercase tracking-[0.18em] text-cyan-300">
                      3 Interconnected Modules Inside Site Auditor
                    </p>
                    <span className="text-[11px] font-mono text-slate-400">
                      Click any module to highlight its workflow
                    </span>
                  </div>

                  {/* 3 Connected Modules Grid */}
                  <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-5">
                    {NEPTUNE_CUSTOM_TOOLS.siteAuditor.modules.map((mod, idx) => {
                      const isActive = activeSiteAuditorModule === mod.id;
                      const ModIcon =
                        mod.id === "seo-site-audit"
                          ? Search
                          : mod.id === "email-marketing"
                          ? Mail
                          : FileBarChart2;

                      return (
                        <motion.div
                          key={mod.id}
                          whileHover={
                            prefersReducedMotion ? undefined : { y: -3 }
                          }
                          onClick={() => setActiveSiteAuditorModule(mod.id)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setActiveSiteAuditorModule(mod.id);
                            }
                          }}
                          className={`relative rounded-2xl border p-5 transition-all cursor-pointer flex flex-col justify-between ${
                            isActive
                              ? "border-cyan-400/55 bg-blue-500/12 shadow-[0_0_28px_rgba(34,211,238,0.14)]"
                              : "border-white/10 bg-white/[0.03] hover:border-blue-400/40"
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-3.5">
                              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/35 bg-blue-500/15 text-cyan-300">
                                <ModIcon className="h-5 w-5" />
                              </span>
                              <span className="font-mono text-xs text-slate-400">
                                Module {mod.number}
                              </span>
                            </div>

                            <h4 className="font-display text-lg font-bold text-white mb-3">
                              {mod.title}
                            </h4>

                            <ul className="space-y-2">
                              {mod.items.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2 text-xs sm:text-sm text-slate-300 leading-relaxed"
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0 mt-1" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Integrations row inside Automated Report Builder module */}
                          {mod.integrations && (
                            <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-wrap gap-2">
                              {mod.integrations.map((integration) => (
                                <span
                                  key={integration}
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-mono text-cyan-200"
                                >
                                  {integration === "Google Search Console" ? (
                                    <GoogleSearchConsoleIcon className="h-3.5 w-3.5" />
                                  ) : (
                                    <GoogleAnalytics4Icon className="h-3.5 w-3.5" />
                                  )}
                                  {integration}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Visual Connector Badge on Desktop between modules */}
                          {idx < 2 && (
                            <span
                              aria-hidden="true"
                              className="hidden lg:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 h-6 w-6 items-center justify-center rounded-full border border-cyan-400/45 bg-[#090e1d] text-cyan-300 shadow"
                            >
                              <ArrowRight className="h-3.5 w-3.5" />
                            </span>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                </article>
              </Reveal>

              {/* Tool 2 (Competitor Analysis Tool) + Featured Achievement */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
                {/* Tool 2: Competitor Analysis Tool */}
                <Reveal delay={0.08} className="lg:col-span-6 h-full">
                  <TiltCard className="h-full rounded-3xl">
                    <article className="h-full glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/35 bg-purple-500/12 px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.16em] text-purple-200">
                            <Cpu className="h-3.5 w-3.5 text-purple-300" />
                            {NEPTUNE_CUSTOM_TOOLS.competitorAnalysisTool.badge}
                          </span>
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/12 text-purple-300">
                            <Target className="h-5 w-5" />
                          </span>
                        </div>

                        <h3 className="font-display text-2xl font-bold text-white">
                          {NEPTUNE_CUSTOM_TOOLS.competitorAnalysisTool.name}
                        </h3>
                        <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                          {
                            NEPTUNE_CUSTOM_TOOLS.competitorAnalysisTool
                              .description
                          }
                        </p>

                        <div className="mt-6 pt-5 border-t border-white/10">
                          <p className="text-xs font-mono uppercase tracking-[0.16em] text-slate-400 mb-3.5">
                            Core Features
                          </p>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {NEPTUNE_CUSTOM_TOOLS.competitorAnalysisTool.coreFeatures.map(
                              (feature) => (
                                <li
                                  key={feature}
                                  className="flex items-start gap-2.5 text-sm text-slate-200"
                                >
                                  <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0 mt-0.5" />
                                  <span>{feature}</span>
                                </li>
                              )
                            )}
                          </ul>
                        </div>
                      </div>
                    </article>
                  </TiltCard>
                </Reveal>

                {/* Featured Achievement */}
                <Reveal delay={0.14} className="lg:col-span-6 h-full">
                  <article className="h-full glass-panel rounded-3xl p-6 sm:p-8 border border-emerald-400/25 bg-gradient-to-br from-emerald-950/20 via-[#0a0f20]/90 to-blue-950/25 flex flex-col justify-between">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.16em] text-emerald-300 mb-4">
                        <Sparkles className="h-3.5 w-3.5" />
                        {NEPTUNE_CUSTOM_TOOLS.featuredAchievement.badge}
                      </span>

                      <h3 className="font-display text-2xl font-bold text-white leading-snug">
                        {NEPTUNE_CUSTOM_TOOLS.featuredAchievement.heading}
                      </h3>

                      <div className="mt-4 space-y-3.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                        {NEPTUNE_CUSTOM_TOOLS.featuredAchievement.paragraphs.map(
                          (para, i) => (
                            <p key={i}>{para}</p>
                          )
                        )}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap gap-2.5">
                      <span className="rounded-xl border border-cyan-400/25 bg-cyan-500/10 px-3 py-1.5 text-xs font-mono text-cyan-200">
                        2 Custom Tools Built Independently
                      </span>
                      <span className="rounded-xl border border-blue-400/25 bg-blue-500/10 px-3 py-1.5 text-xs font-mono text-blue-200">
                        GSC &amp; GA4 API Integration
                      </span>
                    </div>
                  </article>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Previous Experience – YRC */}
      {domainFilter !== "neptune" && (
        <section
          id="yrc-experience"
          className="relative py-20 sm:py-24 bg-[#05070e] border-t border-white/8 overflow-hidden"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHeading
              eyebrow="Previous Experience · Feb 2026 – Sep 2026"
              title="Your Reputation Consultant"
              highlight="(YRC)"
              description="SEO Executive (February 2026 – September 2026): Managed on-page, off-page, technical SEO, and international B2B LinkedIn performance marketing across 5 client accounts."
            />

            {/* Subsection 1: International Client Spotlight */}
            <div className="mb-14">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/35 bg-cyan-500/12 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.18em] text-cyan-200">
                  <Globe2 className="h-4 w-4 text-cyan-300" />
                  International Client · Major Performance Marketing Case Study
                </div>
                <span className="text-xs font-mono text-slate-400">
                  Salesforce B2B Recruitment · LinkedIn Ads + Full-Stack SEO
                </span>
              </div>

              {internationalStudies.map((study, idx) => (
                <CaseStudyCard
                  key={study.id}
                  study={study}
                  onOpen={openStudy}
                  index={idx}
                />
              ))}
            </div>

            {/* Subsection 2: Domestic Clients */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-purple-400/35 bg-purple-500/12 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.18em] text-purple-200">
                  <MapPin className="h-4 w-4 text-purple-300" />
                  Domestic Clients (4 Accounts)
                </div>
                <span className="text-xs font-mono text-slate-400">
                  Healthcare · Automotive OEM · Industrial Automation
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
                {domesticStudies.map((study, idx) => (
                  <CaseStudyCard
                    key={study.id}
                    study={study}
                    onOpen={openStudy}
                    index={idx}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Bottom Portfolio Cross-Link CTA */}
      <section className="py-16 bg-[#060913] border-t border-white/8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="glass-panel rounded-3xl p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300 mb-2">
                Ready to Collaborate
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Want to discuss SEO, Google Ads, or growth strategy?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-2xl">
                Explore my technical capabilities, certifications, or reach out
                directly for Digital Marketing Executive opportunities and
                consultations.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(59,130,246,0.35)] hover:brightness-110 transition"
              >
                Get In Touch
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/#certifications"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-slate-200 hover:border-cyan-400/50 hover:text-white transition"
              >
                View Credentials
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated 10-Section Case Study Detail Modal */}
      <AnimatePresence>
        {selectedStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeStudy}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={
                prefersReducedMotion ? false : { opacity: 0, scale: 0.95, y: 18 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto w-full max-w-5xl rounded-3xl border border-white/15 bg-[#090e1d] shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden max-h-[92vh] flex flex-col"
            >
              {/* Modal Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 sm:px-8 py-4 bg-[#0b1124]">
                <div className="flex items-center gap-3.5 min-w-0">
                  {selectedStudy.logo && (
                    <div className="hidden sm:block rounded-xl bg-white/95 px-2.5 py-1.5 shrink-0">
                      <Image
                        src={selectedStudy.logo}
                        alt={
                          selectedStudy.logoAlt ||
                          `${selectedStudy.clientName} logo`
                        }
                        width={120}
                        height={32}
                        className="h-6 w-auto object-contain"
                      />
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-cyan-300">
                      <span>{selectedStudy.scope}</span>
                      <span className="text-slate-500">·</span>
                      <span>
                        {selectedStudy.roleTitle || selectedStudy.industry}
                      </span>
                    </div>
                    <h2
                      id="case-study-modal-title"
                      className="font-display text-xl sm:text-2xl font-bold text-white mt-0.5 truncate"
                    >
                      {selectedStudy.clientName}
                    </h2>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepStudy(-1)}
                    aria-label="Previous case study"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-white/5 text-slate-300 hover:border-cyan-400/50 hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepStudy(1)}
                    aria-label="Next case study"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-white/5 text-slate-300 hover:border-cyan-400/50 hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <a
                    href={selectedStudy.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/20"
                  >
                    Visit Website
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={closeStudy}
                    aria-label="Close case study details"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/5 text-slate-300 hover:border-white/30 hover:text-white"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Modal Body: All 10 Structured Sections */}
              <div className="overflow-y-auto p-5 sm:p-8 space-y-6">
                {/* 1–3 Summary Metadata Bar */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div>
                    <p className="text-[11px] font-mono uppercase text-slate-400">
                      1. Client / Company
                    </p>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      {selectedStudy.clientName}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-mono uppercase text-slate-400">
                      2. Website URL
                    </p>
                    <a
                      href={selectedStudy.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-mono text-cyan-300 hover:underline mt-0.5"
                    >
                      {selectedStudy.websiteDisplay}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                  <div>
                    <p className="text-[11px] font-mono uppercase text-slate-400">
                      3. Industry
                    </p>
                    <p className="text-sm font-medium text-slate-200 mt-0.5">
                      {selectedStudy.industry}
                    </p>
                  </div>
                </div>

                {/* Individual Metrics Bar inside Modal */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {selectedStudy.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-2xl border border-blue-400/20 bg-blue-500/8 px-4 py-3"
                    >
                      <p className="font-display text-xl font-bold text-cyan-300">
                        {metric.value}
                      </p>
                      <p className="text-xs font-medium text-white">
                        {metric.label}
                      </p>
                      {metric.note && (
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {metric.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {/* 4. Project Overview */}
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                  <h3 className="flex items-center gap-2 font-display text-base font-bold text-white mb-2">
                    <Layers className="h-4 w-4 text-blue-400" />
                    4. Project Overview
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {selectedStudy.projectOverview}
                  </p>
                </div>

                {/* 5 & 6: Business Objectives + My Role & Responsibilities */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                    <h3 className="flex items-center gap-2 font-display text-base font-bold text-white mb-3">
                      <Target className="h-4 w-4 text-purple-400" />
                      5. Business Objectives
                    </h3>
                    <ul className="space-y-2.5">
                      {selectedStudy.businessObjectives.map((obj) => (
                        <li
                          key={obj}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <CheckCircle2 className="h-4 w-4 text-purple-400 shrink-0 mt-0.5" />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                    <h3 className="flex items-center gap-2 font-display text-base font-bold text-white mb-3">
                      <Briefcase className="h-4 w-4 text-cyan-400" />
                      6. My Role &amp; Responsibilities
                    </h3>
                    <ul className="space-y-2.5">
                      {selectedStudy.roleAndResponsibilities.map((role) => (
                        <li
                          key={role}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{role}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Detailed Categorized Responsibilities Grid (for Neptune India & Neptune Automatic) */}
                {selectedStudy.categorizedResponsibilities && (
                  <div className="rounded-2xl border border-blue-400/20 bg-white/[0.02] p-5">
                    <h3 className="font-display text-base font-bold text-white mb-4">
                      Detailed Functional Responsibilities Breakdown
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedStudy.categorizedResponsibilities.map(
                        (group) => (
                          <div
                            key={group.category}
                            className="rounded-xl border border-white/10 bg-[#060913]/80 p-4"
                          >
                            <h4 className="text-sm font-bold text-cyan-300 mb-2">
                              {group.category}
                            </h4>
                            <ul className="space-y-1.5">
                              {group.items.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2 text-xs sm:text-sm text-slate-300"
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5 text-blue-400 shrink-0 mt-1" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                )}

                {/* 7 & 8: SEO Strategies + Performance Marketing */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                    <h3 className="flex items-center gap-2 font-display text-base font-bold text-white mb-3">
                      <TrendingUp className="h-4 w-4 text-blue-400" />
                      7. SEO Strategies Implemented
                    </h3>
                    <ul className="space-y-2.5">
                      {selectedStudy.seoStrategies.map((seo) => (
                        <li
                          key={seo}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <CheckCircle2 className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
                          <span>{seo}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                    <h3 className="flex items-center gap-2 font-display text-base font-bold text-white mb-3">
                      <BarChart3 className="h-4 w-4 text-emerald-400" />
                      8. Performance Marketing Activities
                    </h3>
                    <ul className="space-y-2.5">
                      {selectedStudy.performanceMarketing.map((pm) => (
                        <li
                          key={pm}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{pm}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* 9 & 10: Tools Used + Key Achievements */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                  <div className="md:col-span-5 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                    <h3 className="flex items-center gap-2 font-display text-base font-bold text-white mb-3">
                      <Wrench className="h-4 w-4 text-cyan-400" />
                      9. Tools &amp; Technologies Used
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedStudy.toolsAndTech.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-lg border border-blue-400/25 bg-blue-500/10 px-3 py-1.5 text-xs font-mono text-blue-200"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-7 rounded-2xl border border-emerald-400/25 bg-emerald-500/8 p-5">
                    <h3 className="flex items-center gap-2 font-display text-base font-bold text-white mb-3">
                      <Award className="h-4 w-4 text-emerald-400" />
                      10. Key Achievements &amp; Measurable Results
                    </h3>
                    <ul className="space-y-2.5">
                      {selectedStudy.keyAchievements.map((ach) => (
                        <li
                          key={ach}
                          className="flex items-start gap-2.5 text-sm text-slate-200"
                        >
                          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
