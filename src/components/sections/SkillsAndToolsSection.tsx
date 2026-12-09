"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BarChart3, Globe, Search, Target } from "lucide-react";
import { SKILL_CATEGORIES, TOOLS, type ToolItem } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/motion/MotionPrimitives";

const ICON_MAP = {
  Search,
  Target,
  BarChart3,
  Globe,
};

const ACCENT_STYLES = {
  blue: {
    border: "hover:border-blue-400/50",
    glow: "from-blue-500/20 via-blue-500/5 to-transparent",
    badge: "bg-blue-500/15 text-blue-300 border-blue-400/30",
    chip: "hover:border-blue-400/45 hover:bg-blue-500/15 hover:text-blue-200",
    dot: "bg-blue-400",
  },
  purple: {
    border: "hover:border-purple-400/50",
    glow: "from-purple-500/20 via-purple-500/5 to-transparent",
    badge: "bg-purple-500/15 text-purple-300 border-purple-400/30",
    chip: "hover:border-purple-400/45 hover:bg-purple-500/15 hover:text-purple-200",
    dot: "bg-purple-400",
  },
  cyan: {
    border: "hover:border-cyan-400/50",
    glow: "from-cyan-500/20 via-cyan-500/5 to-transparent",
    badge: "bg-cyan-500/15 text-cyan-300 border-cyan-400/30",
    chip: "hover:border-cyan-400/45 hover:bg-cyan-500/15 hover:text-cyan-200",
    dot: "bg-cyan-400",
  },
  indigo: {
    border: "hover:border-indigo-400/50",
    glow: "from-indigo-500/20 via-indigo-500/5 to-transparent",
    badge: "bg-indigo-500/15 text-indigo-300 border-indigo-400/30",
    chip: "hover:border-indigo-400/45 hover:bg-indigo-500/15 hover:text-indigo-200",
    dot: "bg-indigo-400",
  },
};

function ToolBadgeIcon({ tool }: { tool: ToolItem }) {
  return (
    <div
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 font-mono text-xs font-bold text-white shadow-inner"
      style={{
        background: `linear-gradient(135deg, ${tool.accent}35, ${tool.accent}12)`,
        borderColor: `${tool.accent}55`,
      }}
    >
      {tool.shortCode}
    </div>
  );
}

export function SkillsAndToolsSection() {
  const prefersReducedMotion = useReducedMotion();
  const doubledTools = [...TOOLS, ...TOOLS];
  const doubledToolsReverse = [...[...TOOLS].reverse(), ...[...TOOLS].reverse()];

  return (
    <>
      {/* Skills & Expertise */}
      <section
        id="skills"
        className="relative py-24 sm:py-32 bg-[#060913] overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-3/4 bg-gradient-to-r from-transparent via-purple-500/35 to-transparent"
        />

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Capabilities Matrix"
            title="Skills &"
            highlight="Expertise"
            description="Full-stack digital marketing proficiency spanning technical search optimization, paid acquisition, analytics telemetry, and web execution."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SKILL_CATEGORIES.map((category, idx) => {
              const Icon = ICON_MAP[category.iconName];
              const style = ACCENT_STYLES[category.accent];

              return (
                <Reveal key={category.id} delay={idx * 0.08}>
                  <motion.div
                    whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                    transition={{ duration: 0.25 }}
                    className={`group relative h-full glass-panel rounded-3xl p-6 sm:p-8 transition-all duration-300 ${style.border}`}
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br ${style.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                    />

                    <div className="relative z-10">
                      <div className="flex items-start justify-between gap-4 mb-5">
                        <div className="flex items-center gap-3.5">
                          <div
                            className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${style.badge}`}
                          >
                            <Icon className="h-6 w-6" />
                          </div>
                          <div>
                            <h3 className="font-display text-xl font-bold text-white">
                              {category.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                              {category.subtitle}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-xs text-slate-500">
                          {String(category.skills.length).padStart(2, "0")}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2.5 pt-2">
                        {category.skills.map((skill) => (
                          <span
                            key={skill}
                            className={`inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-200 transition-all duration-200 ${style.chip}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${style.dot}`}
                            />
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tools & Technologies */}
      <section
        id="tools"
        className="relative py-20 sm:py-24 bg-[#05070e] border-y border-white/8 overflow-hidden"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 mb-12">
          <SectionHeading
            eyebrow="Marketing Stack"
            title="Tools &"
            highlight="Technologies"
            description="Industry-standard platforms used daily for campaign management, technical site audits, keyword intelligence, and performance reporting."
          />
        </div>

        {/* Infinite Scrolling Marquee Rows */}
        <div className="marquee-container relative space-y-5 [-webkit-mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          {/* Row 1 */}
          <div className="overflow-hidden">
            <div className="animate-marquee-left gap-4 pr-4">
              {doubledTools.map((tool, i) => (
                <div
                  key={`${tool.id}-r1-${i}`}
                  className="glass-panel flex items-center gap-3.5 rounded-2xl px-5 py-3.5 min-w-[240px] hover:border-blue-400/40 transition-colors"
                >
                  <ToolBadgeIcon tool={tool} />
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      {tool.name}
                    </p>
                    <p className="text-[11px] text-slate-400">{tool.category}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 Reverse */}
          <div className="overflow-hidden">
            <div className="animate-marquee-right gap-4 pr-4">
              {doubledToolsReverse.map((tool, i) => (
                <div
                  key={`${tool.id}-r2-${i}`}
                  className="glass-panel flex items-center gap-3.5 rounded-2xl px-5 py-3.5 min-w-[240px] hover:border-purple-400/40 transition-colors"
                >
                  <ToolBadgeIcon tool={tool} />
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      {tool.name}
                    </p>
                    <p className="text-[11px] text-slate-400">{tool.category}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Accessible Static Grid Summary */}
        <div className="mx-auto max-w-6xl px-4 sm:px-6 mt-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {TOOLS.map((tool) => (
              <div
                key={tool.id}
                className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-white/[0.02] px-3 py-2.5 text-xs text-slate-300"
              >
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: tool.accent }}
                />
                <span className="truncate font-medium">{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
