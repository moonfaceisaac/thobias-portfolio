"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import FolderTab from "./FolderTab";
import DocumentSheet from "../documents/DocumentSheet";
import AboutMeSection from "../id-card/AboutMeSection";
import { PORTFOLIO_DATA, PortfolioSection } from "@/data/portfolioData";
import { motion, AnimatePresence } from "framer-motion";

import stampSvg from "../../assets/svg/not-confidential-stamp2.svg";
import folderTexture from "../../assets/textures/folder-map-texture.webp";

const TABS = [
  { id: "project", label: "Project", color: "#27AA5E" },
  { id: "experience", label: "Experience", color: "#CF3B3B" },
  { id: "education", label: "Education", color: "#6045C3" },
  { id: "hobbies", label: "Hobbies", color: "#D0B753" },
];

export default function FolderContainer() {
  const [activeTabId, setActiveTabId] = useState<string | null>(null);
  const [isUnclipped, setIsUnclipped] = useState<boolean>(false);

  const [isClosing, setIsClosing] = useState(false);
  const [closingSection, setClosingSection] = useState<PortfolioSection | null>(
    null,
  );

  const dossierRef = useRef<HTMLDivElement>(null);
  const manualCloseRef = useRef(false);
  const activeTabRef = useRef<string | null>(null);

  useEffect(() => {
    activeTabRef.current = activeTabId;
  }, [activeTabId]);

  const activeSection = activeTabId ? PORTFOLIO_DATA[activeTabId] : null;

  const openTab = useCallback((id: string) => {
    manualCloseRef.current = false;
    setIsClosing(false);
    setClosingSection(null);
    setActiveTabId(id);
  }, []);

  const closeDossier = useCallback((isManual: boolean) => {
    if (isManual) manualCloseRef.current = true;
    const currentId = activeTabRef.current;
    if (currentId && PORTFOLIO_DATA[currentId]) {
      setClosingSection(PORTFOLIO_DATA[currentId]);
    }
    setIsClosing(true);
    setActiveTabId(null);
  }, []);

  const handleCoverEnterComplete = () => {
    if (isClosing) {
      setIsClosing(false);
      setClosingSection(null);
    }
  };

  // Pure scroll-driven toggle for both the hero stack AND the dossier (rAF-throttled)
  useEffect(() => {
    let rafId = 0;

    const updateFromScroll = () => {
      rafId = 0;
      const y = window.scrollY;

      // 1. Hero stacked cards: unclip on scroll down, re-clip on scroll back up
      if (y > 90) {
        setIsUnclipped((prev) => (prev ? prev : true));
      } else if (y < 30) {
        setIsUnclipped((prev) => (prev ? false : prev));
      }

      // 2. Dossier: auto-open when scrolled into dossier / near bottom, auto-close when scrolled back up
      const dossierEl = dossierRef.current;
      if (!dossierEl) return;

      const dossierTop = dossierEl.getBoundingClientRect().top;
      const vh = window.innerHeight;
      const nearBottom = vh + y >= document.documentElement.scrollHeight - 140;

      if (dossierTop > vh * 0.72 || y < 120) {
        manualCloseRef.current = false;
        if (activeTabRef.current) {
          closeDossier(false);
        }
        return;
      }

      if (
        !activeTabRef.current &&
        !manualCloseRef.current &&
        (dossierTop <= vh * 0.48 || (nearBottom && y > 120))
      ) {
        openTab("project");
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateFromScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [openTab, closeDossier]);

  const sectionToRender = activeSection ?? closingSection;
  const showSheet = !!activeTabId || isClosing;

  // Color of the divider sheet visible behind the cover (matches top tab when closed, active tab when open)
  const dividerColor = sectionToRender?.color ?? TABS[0].color;

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 flex flex-col items-center gap-10">
      {/* 1. HERO: Centered Scroll-to-Unclip ID Card, Business Card & About Me */}
      <AboutMeSection isUnclipped={isUnclipped} />

      {/* 2. FIGMA-ACCURATE FIXED-HEIGHT MANILA DOSSIER */}
      <div
        id="dossier"
        ref={dossierRef}
        className={`relative w-full max-w-4xl flex flex-row items-stretch ${
          showSheet
            ? "min-h-[900px] md:h-[min(123vh,1260px)]"
            : "h-[900px] md:h-[min(123vh,1260px)]"
        }`}
      >
        {/* LEFT ORANGE FOLDER SPINE (peeks out on the left when opened, like Figma Pic 2) */}
        <div className="relative z-20 w-7 sm:w-11 shrink-0 bg-[#FF894A] rounded-l-sm overflow-hidden border-y border-l border-white/15">
          <div className="absolute inset-0 pointer-events-none opacity-25 mix-blend-overlay">
            <Image
              src={folderTexture}
              alt=""
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* MAIN COLORED DIVIDER BODY (merges seamlessly into the active right trapezoid tab) */}
        <div
          className="relative z-20 flex-1 min-w-0 flex flex-col transition-colors duration-300"
          style={{ backgroundColor: dividerColor }}
        >
          {showSheet && sectionToRender && (
            <div className="flex flex-col h-full min-h-0">
              {/* Top colored divider margin with Close button */}
              <div className="flex items-center justify-between px-4 sm:px-6 pt-3 pb-2 shrink-0">
                <button
                  type="button"
                  onClick={() => closeDossier(true)}
                  className="text-xs font-mono text-white/90 hover:text-white underline cursor-pointer"
                >
                  ← Close Dossier Cover
                </button>
                <span className="hidden md:inline font-mono text-[11px] text-white/75">
                  Scroll inside paper ↓
                </span>
              </div>

              {/* Beige Ring-Bound Notebook Sheet (fixed & scrollable on desktop, natural on mobile) */}
              <div className="flex-1 min-h-0 px-3 sm:px-5 pb-4 sm:pb-5 flex">
                <DocumentSheet section={sectionToRender} />
              </div>
            </div>
          )}
        </div>

        {/* RIGHT VERTICAL ANGLED TRAPEZOID TABS (spanning full height of folder like Figma Pics 1 & 2) */}
        <div
          role="tablist"
          aria-label="Portfolio sections"
          className="relative flex flex-col gap-1 py-2 shrink-0"
        >
          {TABS.map((tab) => (
            <FolderTab
              key={tab.id}
              id={tab.id}
              label={tab.label}
              color={tab.color}
              isActive={activeTabId === tab.id}
              onClick={() => openTab(tab.id)}
            />
          ))}
        </div>

        {/* ORANGE FRONT COVER (sits over left spine + divider, leaving ~22px of top colored divider + tabs peeking on right like Figma Pic 1) */}
        <AnimatePresence initial={false}>
          {!activeTabId && (
            <motion.div
              key="cover"
              role="button"
              tabIndex={0}
              aria-label="Open portfolio dossier"
              onClick={() => openTab("project")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openTab("project");
                }
              }}
              className="absolute inset-y-0 left-0 right-14 sm:right-18 z-40 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-l-sm will-change-transform"
              style={{
                transformOrigin: "left center",
                backfaceVisibility: "hidden",
                transformPerspective: 2000,
              }}
              initial={{ rotateY: -110, opacity: 1 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: -110, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.42, 0, 0.58, 1] }}
              onAnimationComplete={handleCoverEnterComplete}
            >
              <div className="relative w-full h-full bg-[#FF894A] rounded-l-sm overflow-hidden border border-white/15 flex flex-col items-center justify-start px-6 pt-14 sm:pt-20">
                {/* Map Texture Overlay */}
                <div className="absolute inset-0 pointer-events-none opacity-25 mix-blend-overlay">
                  <Image
                    src={folderTexture}
                    alt="Folder texture"
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Subtle hint */}
                <div className="relative z-10 text-white/85 font-mono text-xs sm:text-sm pb-6 text-center">
                  [ Scroll down or click any tab on the right to open dossier ]
                </div>

                {/* NOT CONFIDENTIAL Stamp */}
                <div className="relative w-[72%] min-w-[200px] max-w-[520px] aspect-[3/1] z-10">
                  <Image
                    src={stampSvg}
                    alt="Not Confidential Stamp"
                    fill
                    className="object-contain -rotate-3"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
