"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { ACHIEVEMENTS } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/motion/MotionPrimitives";

function AnimatedCounter({
  target,
  suffix,
}: {
  target: number;
  suffix: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;

    const duration = 1200;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, prefersReducedMotion, target]);

  return (
    <span ref={ref}>
      {prefersReducedMotion ? target : count}
      {suffix}
    </span>
  );
}

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="relative py-24 bg-[#060913] border-y border-white/8 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cyber-dots opacity-40"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Measurable Impact"
          title="Key Professional"
          highlight="Highlights"
          description="Verified milestones documented across my updated resume—reflecting consistent execution in SEO, paid media, and analytics."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {ACHIEVEMENTS.map((stat, idx) => (
            <Reveal key={stat.id} delay={idx * 0.07}>
              <div className="h-full glass-panel glass-panel-hover rounded-3xl p-6 text-center flex flex-col justify-center">
                <p className="font-display text-3xl sm:text-4xl font-bold text-gradient-animated">
                  <AnimatedCounter
                    target={stat.numericValue}
                    suffix={stat.suffix}
                  />
                </p>
                <h3 className="mt-2.5 font-display text-sm sm:text-base font-semibold text-white">
                  {stat.label}
                </h3>
                <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                  {stat.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
