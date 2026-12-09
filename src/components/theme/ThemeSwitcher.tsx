"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Palette } from "lucide-react";
import {
  THEME_OPTIONS,
  usePortfolioTheme,
  type PortfolioTheme,
} from "@/components/theme/ThemeProvider";

export function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme } = usePortfolioTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  if (compact) {
    return (
      <div className="pt-2 border-t border-white/10">
        <p className="px-2 pb-2 text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Palette className="h-3.5 w-3.5 text-cyan-400" />
          Website Theme
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {THEME_OPTIONS.map((opt) => {
            const active = theme === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTheme(opt.id)}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${
                  active
                    ? "border-cyan-400/60 bg-blue-500/15 text-white"
                    : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25"
                }`}
              >
                <span className="flex items-center -space-x-1 shrink-0">
                  {opt.swatches.map((hex, i) => (
                    <span
                      key={i}
                      className="h-3 w-3 rounded-full border border-white/30"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </span>
                <span className="truncate">{opt.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Choose website theme"
        aria-expanded={open}
        aria-haspopup="menu"
        className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-slate-200 whitespace-nowrap transition hover:border-cyan-400/45 hover:bg-cyan-500/10 hover:text-white cursor-pointer"
      >
        <Palette className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
        <span>Theme</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label="Theme options"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className="absolute right-0 mt-2.5 w-64 rounded-2xl border border-white/15 bg-[#090e1d]/98 backdrop-blur-xl p-2 shadow-[0_20px_50px_rgba(0,0,0,0.65)] z-50"
          >
            <p className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400">
              Select Theme
            </p>
            <div className="space-y-1">
              {THEME_OPTIONS.map((opt) => {
                const active = theme === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={active}
                    onClick={() => {
                      setTheme(opt.id as PortfolioTheme);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2.5 rounded-xl px-3 py-2.5 text-left transition cursor-pointer ${
                      active
                        ? "bg-blue-600/20 border border-blue-400/40 text-white"
                        : "border border-transparent text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="flex items-center -space-x-1 shrink-0">
                        {opt.swatches.map((hex, i) => (
                          <span
                            key={i}
                            className="h-3.5 w-3.5 rounded-full border border-white/30"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold truncate">
                          {opt.name}
                        </p>
                        <p className="text-[10px] text-slate-400 truncate">
                          {opt.description}
                        </p>
                      </div>
                    </div>
                    {active && (
                      <Check className="h-4 w-4 text-cyan-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
