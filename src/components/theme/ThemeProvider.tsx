"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type PortfolioTheme = "cyber" | "solar" | "light";

export interface ThemeOption {
  id: PortfolioTheme;
  name: string;
  description: string;
  swatches: [string, string, string];
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: "cyber",
    name: "Cyber Void",
    description: "Obsidian dark · Electric blue & neon purple",
    swatches: ["#05070e", "#3b82f6", "#a855f7"],
  },
  {
    id: "solar",
    name: "Solar Crimson",
    description: "Midnight noir · Amber gold & crimson",
    swatches: ["#0b0608", "#f59e0b", "#f43f5e"],
  },
  {
    id: "light",
    name: "Executive Light",
    description: "Bright studio · Crisp slate & cobalt",
    swatches: ["#f4f7fc", "#2563eb", "#7c3aed"],
  },
];

interface ThemeContextValue {
  theme: PortfolioTheme;
  setTheme: (next: PortfolioTheme) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "cyber",
  setTheme: () => {},
});

const STORAGE_KEY = "ns-portfolio-theme";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<PortfolioTheme>(() => {
    if (typeof window !== "undefined") {
      const saved = window.localStorage.getItem(STORAGE_KEY) as PortfolioTheme | null;
      if (saved && THEME_OPTIONS.some((t) => t.id === saved)) {
        return saved;
      }
    }
    return "cyber";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures in restricted modes
    }
  }, [theme]);

  const setTheme = (next: PortfolioTheme) => {
    setThemeState(next);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function usePortfolioTheme() {
  return useContext(ThemeContext);
}
