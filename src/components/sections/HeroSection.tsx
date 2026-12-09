"use client";

import React, { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Download,
  MapPin,
  Sparkles,
} from "lucide-react";
import {
  FacebookIcon,
  GoogleIcon,
  InstagramIcon,
  LinkedInIcon,
  MetaIcon,
  WhatsAppIcon,
  XTwitterIcon,
  YouTubeIcon,
} from "@/components/icons/BrandIcons";
import { PERSONAL_INFO } from "@/data/portfolio";
import { MagneticWrapper } from "@/components/motion/MotionPrimitives";

interface FloatingIconConfig {
  name: string;
  Icon: React.ComponentType<{ className?: string }>;
  xPct: number;
  yPct: number;
  color: string;
  driftX: number[];
  driftY: number[];
  dur: number;
  delay: number;
}

const FLOATING_SOCIAL_ICONS: FloatingIconConfig[] = [
  {
    name: "LinkedIn",
    Icon: LinkedInIcon,
    xPct: 22,
    yPct: 16,
    color: "text-[#0A66C2] drop-shadow-[0_0_18px_rgba(10,102,194,0.55)]",
    driftX: [-6, 8, -6],
    driftY: [-10, 8, -10],
    dur: 5.2,
    delay: 0,
  },
  {
    name: "WhatsApp",
    Icon: WhatsAppIcon,
    xPct: 54,
    yPct: 10,
    color: "text-[#25D366] drop-shadow-[0_0_18px_rgba(37,211,102,0.55)]",
    driftX: [6, -6, 6],
    driftY: [-8, 10, -8],
    dur: 4.8,
    delay: 0.3,
  },
  {
    name: "Instagram",
    Icon: InstagramIcon,
    xPct: 82,
    yPct: 20,
    color: "text-[#E1306C] drop-shadow-[0_0_18px_rgba(225,48,108,0.55)]",
    driftX: [-7, 7, -7],
    driftY: [8, -10, 8],
    dur: 5.5,
    delay: 0.5,
  },
  {
    name: "Google",
    Icon: GoogleIcon,
    xPct: 14,
    yPct: 48,
    color: "text-[#FBBF24] drop-shadow-[0_0_18px_rgba(251,191,36,0.55)]",
    driftX: [8, -8, 8],
    driftY: [-7, 9, -7],
    dur: 5.8,
    delay: 0.2,
  },
  {
    name: "Meta",
    Icon: MetaIcon,
    xPct: 50,
    yPct: 44,
    color: "text-[#3B82F6] drop-shadow-[0_0_20px_rgba(59,130,246,0.6)]",
    driftX: [-5, 6, -5],
    driftY: [9, -8, 9],
    dur: 4.9,
    delay: 0.6,
  },
  {
    name: "Facebook",
    Icon: FacebookIcon,
    xPct: 84,
    yPct: 52,
    color: "text-[#1877F2] drop-shadow-[0_0_18px_rgba(24,119,242,0.55)]",
    driftX: [-8, 6, -8],
    driftY: [-9, 7, -9],
    dur: 5.4,
    delay: 0.4,
  },
  {
    name: "YouTube",
    Icon: YouTubeIcon,
    xPct: 26,
    yPct: 80,
    color: "text-[#EF4444] drop-shadow-[0_0_18px_rgba(239,68,68,0.55)]",
    driftX: [7, -7, 7],
    driftY: [7, -9, 7],
    dur: 5.1,
    delay: 0.7,
  },
  {
    name: "X",
    Icon: XTwitterIcon,
    xPct: 68,
    yPct: 82,
    color: "text-slate-100 drop-shadow-[0_0_16px_rgba(148,163,184,0.45)]",
    driftX: [-6, 7, -6],
    driftY: [-8, 8, -8],
    dur: 5.6,
    delay: 0.15,
  },
];

function subscribeFinePointerHero(cb: () => void) {
  const m = window.matchMedia("(pointer: fine)");
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}

function getFinePointerHero() {
  return window.matchMedia("(pointer: fine)").matches;
}

function InteractiveFloatingIcon({
  item,
  pointer,
  stageSize,
  prefersReducedMotion,
  enableDrag,
}: {
  item: FloatingIconConfig;
  pointer: { x: number; y: number; active: boolean };
  stageSize: { w: number; h: number };
  prefersReducedMotion: boolean | null;
  enableDrag: boolean;
}) {
  const Icon = item.Icon;
  const repelX = useMotionValue(0);
  const repelY = useMotionValue(0);
  const springX = useSpring(repelX, { stiffness: 180, damping: 16 });
  const springY = useSpring(repelY, { stiffness: 180, damping: 16 });

  React.useEffect(() => {
    if (prefersReducedMotion || !pointer.active || stageSize.w === 0) {
      repelX.set(0);
      repelY.set(0);
      return;
    }
    const iconX = (item.xPct / 100) * stageSize.w;
    const iconY = (item.yPct / 100) * stageSize.h;
    const dx = iconX - pointer.x;
    const dy = iconY - pointer.y;
    const dist = Math.hypot(dx, dy);
    const radius = 150;

    if (dist < radius && dist > 1) {
      const force = ((radius - dist) / radius) * 34;
      repelX.set((dx / dist) * force);
      repelY.set((dy / dist) * force);
    } else {
      repelX.set(0);
      repelY.set(0);
    }
  }, [
    item.xPct,
    item.yPct,
    pointer,
    stageSize,
    prefersReducedMotion,
    repelX,
    repelY,
  ]);

  return (
    <motion.div
      style={{
        left: `${item.xPct}%`,
        top: `${item.yPct}%`,
        x: springX,
        y: springY,
      }}
      className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
    >
      <motion.div
        aria-label={item.name}
        title={item.name}
        drag={enableDrag && !prefersReducedMotion}
        dragSnapToOrigin
        dragElastic={0.45}
        dragTransition={{ bounceStiffness: 260, bounceDamping: 18 }}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: item.driftX,
                y: item.driftY,
                rotate: [-3, 3, -3],
              }
        }
        whileHover={
          prefersReducedMotion
            ? undefined
            : { scale: 1.32, rotate: 6, transition: { duration: 0.2 } }
        }
        whileTap={prefersReducedMotion ? undefined : { scale: 1.18 }}
        transition={{
          duration: item.dur,
          repeat: Infinity,
          ease: "easeInOut",
          delay: item.delay,
        }}
        className={`${
          enableDrag ? "cursor-grab active:cursor-grabbing" : "cursor-pointer touch-pan-y"
        } select-none p-2`}
      >
        <Icon className={`h-9 w-9 sm:h-11 sm:w-11 ${item.color}`} />
      </motion.div>
    </motion.div>
  );
}

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const isFinePointer = useSyncExternalStore(
    subscribeFinePointerHero,
    getFinePointerHero,
    () => false
  );
  const containerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [stagePointer, setStagePointer] = useState({
    x: 0,
    y: 0,
    active: false,
  });
  const [stageSize, setStageSize] = useState({ w: 0, h: 0 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const orbParallaxY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen min-h-[100svh] flex items-center pt-28 pb-20 overflow-hidden bg-[#05070e]"
    >
      {/* Background Cyber Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cyber-grid opacity-75 [-webkit-mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
      />

      {/* Mouse-Following Light Effect */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(640px circle at ${mousePos.x}% ${mousePos.y}%, rgba(59, 130, 246, 0.14), rgba(168, 85, 247, 0.06) 35%, transparent 70%)`,
          }}
        />
      )}

      {/* Ambient Glowing Orbs with Parallax */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: orbParallaxY }}
        className="pointer-events-none absolute -top-28 -left-28 h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-[120px] animate-pulse-glow"
      />
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: parallaxY }}
        className="pointer-events-none absolute top-1/3 -right-32 h-[460px] w-[460px] rounded-full bg-purple-600/18 blur-[130px] animate-pulse-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 h-[300px] w-[420px] rounded-full bg-cyan-500/12 blur-[120px]"
      />

      {/* Floating Abstract 3D Geometric Rings */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-[16%] hidden lg:block"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
            className="h-72 w-72 rounded-full border border-dashed border-blue-500/15"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            className="absolute inset-8 rounded-full border border-purple-500/20"
          />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-6xl w-full px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Name Eyebrow */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="font-mono text-sm sm:text-base uppercase tracking-[0.22em] text-cyan-300 mb-3"
            >
              {PERSONAL_INFO.name}
            </motion.p>

            {/* Main Hero Headline */}
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight text-white leading-[1.08]"
            >
              Turning Digital Strategies Into{" "}
              <span className="text-gradient-animated">Measurable Growth.</span>
            </motion.h1>

            {/* Supporting Headline */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-6 text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-2xl"
            >
              {PERSONAL_INFO.supportingText}
            </motion.p>

            {/* Quick Location & Focus Pills */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42 }}
              className="mt-5 flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-400"
            >
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5">
                <MapPin className="h-3.5 w-3.5 text-blue-400" />
                {PERSONAL_INFO.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5">
                <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                Google Ads · Meta Ads · SEO · GA4
              </span>
            </motion.div>

            {/* Primary Magnetic CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticWrapper>
                <Link
                  href="/case-studies"
                  className="group relative inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-7 py-4 text-sm sm:text-base font-semibold text-white shadow-[0_0_32px_rgba(59,130,246,0.4)] transition-all hover:shadow-[0_0_44px_rgba(168,85,247,0.5)] hover:brightness-110"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </MagneticWrapper>

              <MagneticWrapper>
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download="Nishant-Sharma-Resume.pdf"
                  className="group inline-flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white/[0.05] px-7 py-4 text-sm sm:text-base font-semibold text-white backdrop-blur-md transition-all hover:border-cyan-400/50 hover:bg-cyan-500/10"
                >
                  <Download className="h-4 w-4 text-cyan-400 transition-transform group-hover:-translate-y-0.5" />
                  <span>Download My Resume</span>
                </a>
              </MagneticWrapper>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect with Nishant Sharma on LinkedIn"
                className="inline-flex h-13 w-13 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04] text-slate-300 transition hover:border-blue-400/50 hover:bg-blue-500/15 hover:text-white"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
            </motion.div>
          </div>

          {/* Right Interactive Floating Social Icons Only */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={prefersReducedMotion ? undefined : { y: parallaxY }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div
              ref={stageRef}
              onMouseMove={(e) => {
                if (prefersReducedMotion || !stageRef.current) return;
                const rect = stageRef.current.getBoundingClientRect();
                setStageSize({ w: rect.width, h: rect.height });
                setStagePointer({
                  x: e.clientX - rect.left,
                  y: e.clientY - rect.top,
                  active: true,
                });
              }}
              onMouseLeave={() =>
                setStagePointer((prev) => ({ ...prev, active: false }))
              }
              className="relative w-full max-w-[440px] h-[340px] sm:h-[400px]"
            >
              {FLOATING_SOCIAL_ICONS.map((item) => (
                <InteractiveFloatingIcon
                  key={item.name}
                  item={item}
                  pointer={stagePointer}
                  stageSize={stageSize}
                  prefersReducedMotion={prefersReducedMotion}
                  enableDrag={isFinePointer}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About Me section"
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-slate-400 hover:text-cyan-300 transition-colors"
      >
        <span>Scroll</span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-8 w-5 items-start justify-center rounded-full border border-white/20 p-1"
        >
          <ArrowDown className="h-3 w-3 text-cyan-400" />
        </motion.span>
      </motion.a>
    </section>
  );
}
