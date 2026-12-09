import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#05070e] px-4 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cyber-grid opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]"
      />

      <div className="relative z-10 glass-panel max-w-lg w-full rounded-3xl p-8 sm:p-10 text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/35 bg-cyan-500/10 text-cyan-300">
          <Compass className="h-7 w-7" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-300">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-gradient-animated">
          Route Not Found
        </h1>
        <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
          The page you are looking for doesn&apos;t exist or has been moved.
          Return to Nishant Sharma&apos;s portfolio to explore case studies,
          experience, and credentials.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(59,130,246,0.35)] hover:brightness-110 transition"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>
      </div>
    </div>
  );
}
