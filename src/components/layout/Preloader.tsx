"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { withBasePath } from "@/data/portfolio";

export function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const raf = window.requestAnimationFrame(() => {
      setMounted(true);
      setVisible(true);
    });
    const timer = window.setTimeout(() => setVisible(false), 750);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [prefersReducedMotion]);

  if (!mounted || prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: "easeInOut" } }}
          className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05070e]"
          aria-hidden="true"
        >
          <div className="relative flex flex-col items-center gap-5">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="relative flex h-28 w-[204px] items-center justify-center"
            >
              <Image
                src={withBasePath("/images/brand/ns-logo.png")}
                alt="Nishant Sharma NS Logo"
                fill
                preload={true}
                sizes="204px"
                className="object-contain drop-shadow-[0_0_28px_rgba(59,130,246,0.45)]"
              />
            </motion.div>

            <div className="w-48 overflow-hidden rounded-full bg-slate-800/80 h-1">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400"
              />
            </div>

            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-slate-400">
              Nishant Sharma · Growth Portfolio
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
