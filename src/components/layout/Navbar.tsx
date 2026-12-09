"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO, withBasePath } from "@/data/portfolio";
import { ThemeSwitcher } from "@/components/theme/ThemeSwitcher";

const NAV_LINKS = [
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "Skills", href: "/#skills", sectionId: "skills" },
  { label: "Case Studies", href: "/case-studies", sectionId: "case-studies" },
  { label: "Credentials", href: "/#certifications", sectionId: "certifications" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      if (!isHomePage) return;

      const sectionIds = [
        "hero",
        "about",
        "experience",
        "skills",
        "certifications",
        "contact",
      ];
      for (const id of [...sectionIds].reverse()) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHomePage]);

  const handleMobileSectionNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    href: string
  ) => {
    if (!isHomePage || href === "/case-studies") {
      setMobileOpen(false);
      return;
    }
    e.preventDefault();
    setMobileOpen(false);
    setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", `#${sectionId}`);
      }
    }, 180);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 pt-4 transition-all duration-300">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto max-w-6xl rounded-2xl transition-all duration-300 ${
          scrolled || mobileOpen
            ? "glass-panel bg-[#070b16]/95 px-4 sm:px-6 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
            : "bg-transparent px-2 sm:px-4 py-2 border border-transparent"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <Link
            href={isHomePage ? "#hero" : "/"}
            aria-label="Nishant Sharma - Home"
            className="group flex items-center shrink-0 focus:outline-none"
          >
            <span className="relative flex h-12 w-[92px] sm:h-14 sm:w-[112px] shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <Image
                src={withBasePath("/images/brand/ns-logo.png")}
                alt="Nishant Sharma NS Logo"
                width={224}
                height={123}
                preload={true}
                className="h-full w-full object-contain drop-shadow-[0_2px_12px_rgba(59,130,246,0.35)]"
              />
            </span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-1 rounded-xl border border-white/8 bg-white/[0.03] px-2 py-1.5 whitespace-nowrap">
            {NAV_LINKS.map((link) => {
              const isCaseStudiesRoute = link.href === "/case-studies";
              const isActive = isCaseStudiesRoute
                ? pathname.startsWith("/case-studies")
                : isHomePage && activeSection === link.sectionId;
              const resolvedHref =
                isHomePage && !isCaseStudiesRoute
                  ? `#${link.sectionId}`
                  : link.href;

              return (
                <li key={link.href}>
                  <Link
                    href={resolvedHref}
                    className={`relative rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? "text-white"
                        : "text-slate-400 hover:text-slate-100"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-blue-600/30 via-purple-600/25 to-cyan-500/25 border border-blue-400/30"
                      />
                    )}
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <ThemeSwitcher />
            <a
              href={PERSONAL_INFO.resumeUrl}
              download="Nishant-Sharma-Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-slate-200 whitespace-nowrap transition hover:border-cyan-400/45 hover:bg-cyan-500/10 hover:text-white"
            >
              <Download className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
              Resume
            </a>
            <Link
              href={isHomePage ? "#contact" : "/#contact"}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shadow-[0_0_20px_rgba(59,130,246,0.35)] transition hover:brightness-110"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 hover:border-blue-400/40"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="mt-3 pt-3 border-t border-white/10 flex flex-col gap-1.5 bg-[#070b16]/95 rounded-xl p-2">
                {NAV_LINKS.map((link) => {
                  const isCaseStudiesRoute = link.href === "/case-studies";
                  const resolvedHref =
                    isHomePage && !isCaseStudiesRoute
                      ? `#${link.sectionId}`
                      : link.href;
                  const active = isCaseStudiesRoute
                    ? pathname.startsWith("/case-studies")
                    : false;

                  return (
                    <Link
                      key={link.href}
                      href={resolvedHref}
                      onClick={(e) =>
                        handleMobileSectionNav(e, link.sectionId, link.href)
                      }
                      className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        active
                          ? "bg-blue-600/20 text-cyan-200 border border-blue-400/30"
                          : "text-slate-200 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <ThemeSwitcher compact />
                <div className="mt-2 flex flex-col sm:flex-row gap-2 pt-2 border-t border-white/10">
                  <a
                    href={PERSONAL_INFO.resumeUrl}
                    download="Nishant-Sharma-Resume.pdf"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    <Download className="h-4 w-4 text-cyan-400" />
                    Download Resume
                  </a>
                  <Link
                    href={isHomePage ? "#contact" : "/#contact"}
                    onClick={(e) =>
                      handleMobileSectionNav(e, "contact", "/#contact")
                    }
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    Contact Me
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
