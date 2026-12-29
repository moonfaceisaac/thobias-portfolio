"use client";

import { useEffect, useState } from "react";

export default function FloatingQuickBar() {
  const [visible, setVisible] = useState(false);
  const [cvNotice, setCvNotice] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const next = window.scrollY > 360;
      setVisible((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleCvClick = () => {
    setCvNotice(true);
    window.setTimeout(() => setCvNotice(false), 2400);
  };

  return (
    <div
      className={`fixed bottom-4 md:bottom-auto md:top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-3 md:-translate-y-3 pointer-events-none"
      }`}
    >
      <div className="flex items-center gap-2.5 sm:gap-3 px-4 py-2 rounded-full bg-[#1B1A1A]/95 border border-white/15 shadow-2xl backdrop-blur-md text-xs whitespace-nowrap">
        <a
          href="#top"
          className="font-caladea font-bold tracking-wide text-white hover:text-[#FF894A] transition-colors"
        >
          THOBIAS
        </a>
        <span className="text-white/25">|</span>
        <span className="hidden sm:inline-flex items-center gap-1.5 text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          Open to opportunities
        </span>
        <button
          type="button"
          onClick={handleCvClick}
          title="CV PDF coming soon"
          className="px-2.5 py-1 rounded-full bg-[#FF894A] text-[#1A1817] font-semibold hover:brightness-110 transition cursor-pointer"
        >
          {cvNotice ? "CV Soon" : "Download CV"}
        </button>
        <a
          href="mailto:thoxir058@gmail.com"
          className="text-white/80 hover:text-white transition-colors"
        >
          Email
        </a>
        <a
          href="https://github.com/moonfaceisaac"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline text-white/80 hover:text-white transition-colors"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/thobias-zandisko-panjaitan-437452225"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline text-white/80 hover:text-white transition-colors"
        >
          LinkedIn
        </a>
      </div>
    </div>
  );
}
