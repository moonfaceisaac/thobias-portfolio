"use client";

import { useState } from "react";

export default function Header() {
  const [cvNotice, setCvNotice] = useState(false);

  const handleCvClick = () => {
    setCvNotice(true);
    window.setTimeout(() => setCvNotice(false), 2600);
  };

  return (
    <header className="w-full max-w-5xl mx-auto px-4 text-center pt-8 pb-6 border-b border-[#444444]/60">
      <h1 className="font-caladea text-4xl sm:text-5xl md:text-[64px] font-normal tracking-wide text-white uppercase select-none">
        THOBIAS&apos; PORTFOLIO
      </h1>
      <p className="mt-2 font-caladea text-sm sm:text-base text-white/75 max-w-xl mx-auto">
        Full-Stack Web Developer &amp; Data Analyst — building practical web
        systems and applied ML tools end to end.
      </p>

      {/* Recruiter Quick-Action Strip */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 text-xs">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Open to opportunities
        </span>
        <span className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/75 font-mono">
          Medan, ID · UTC+7
        </span>
        <button
          type="button"
          onClick={handleCvClick}
          title="CV PDF coming soon"
          className="px-3.5 py-1.5 rounded-full bg-[#FF894A] text-[#1A1817] font-semibold hover:brightness-110 transition cursor-pointer"
        >
          {cvNotice ? "CV PDF coming soon" : "Download CV ↓"}
        </button>
        <a
          href="mailto:thoxir058@gmail.com"
          className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white hover:bg-white/15 transition"
        >
          Email
        </a>
        <a
          href="https://github.com/moonfaceisaac"
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white hover:bg-white/15 transition"
        >
          GitHub ↗
        </a>
        <a
          href="https://www.linkedin.com/in/thobias-zandisko-panjaitan-437452225"
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white hover:bg-white/15 transition"
        >
          LinkedIn ↗
        </a>
      </div>
    </header>
  );
}