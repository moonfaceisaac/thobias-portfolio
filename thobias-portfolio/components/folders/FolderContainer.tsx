"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import FolderTab from "./FolderTab";
import DocumentSheet from "../documents/DocumentSheet";
import AboutMeSection from "../id-card/AboutMeSection";
import {
  PORTFOLIO_DATA,
  PortfolioSection,
} from "@/data/portfolioData";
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

  // Pure scroll-driven toggle for both the hero stack AND the dossier
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;

      // 1. Hero stacked cards: unclip on scroll down, re-clip on scroll back up
      if (y > 90) {
        setIsUnclipped(true);
      } else if (y < 30) {
        setIsUnclipped(false);
      }

      // 2. Dossier: auto-open when scrolled into dossier / near bottom, auto-close when scrolled back up
      const dossierEl = dossierRef.current;
      if (!dossierEl) return;

      const dossierTop = dossierEl.getBoundingClientRect().top;
      const vh = window.innerHeight;
      const nearBottom = vh + y >= document.documentElement.scrollHeight - 140;

      // Scrolled back up above the dossier -> auto-close & reset manualClose lock
      if (dossierTop > vh * 0.72 || y < 120) {
        manualCloseRef.current = false;
        if (activeTabRef.current) {
          closeDossier(false);
        }
        return;
      }

      // Scrolled down into the dossier / near bottom -> auto-open to Project tab
      if (
        !activeTabRef.current &&
        !manualCloseRef.current &&
        (dossierTop <= vh * 0.48 || (nearBottom && y > 120))
      ) {
        openTab("project");
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [openTab, closeDossier]);

  const sectionToRender = activeSection ?? closingSection;
  const showSheet = !!activeTabId || isClosing;

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 flex flex-col items-center gap-10">
      {/* 1. HERO: Centered Scroll-to-Unclip ID Card, Business Card & About Me */}
      <AboutMeSection isUnclipped={isUnclipped} />

      {/* 2. FULL-WIDTH MANILA DOSSIER */}
      <div
        id="dossier"
        ref={dossierRef}
        className="relative pl-13 pb-4 z-0 min-h-[780px] w-full max-w-4xl bg-[#FF894A] rounded-sm shadow-2xl flex flex-row items-start"
      >
        <div className="flex-1 min-h-full z-20">
          {showSheet && sectionToRender && (
            <div className="relative z-0">
              <div className="flex justify-between items-center mb-2 pt-3 pr-4">
                <button
                  type="button"
                  onClick={() => closeDossier(true)}
                  className="text-xs font-mono text-white/90 hover:text-white underline cursor-pointer"
                >
                  ← Close Dossier Cover
                </button>
              </div>
              <DocumentSheet section={sectionToRender} />
            </div>
          )}

          {/* COVER — sits on top of the sheet, flips open in 3D */}
          <AnimatePresence initial={false}>
            {!activeTabId && (
              <motion.div
                key="cover"
                onClick={() => openTab("project")}
                className="absolute inset-y-0 -left-4 -right-3 ml-3 mr-14 z-0 flex flex-col justify-between items-center cursor-pointer"
                style={{
                  transformOrigin: "left center",
                  backfaceVisibility: "hidden",
                  transformPerspective: 2000,
                }}
                initial={{ rotateY: -110, opacity: 1 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: -110, opacity: 1 }}
                transition={{ duration: 1.0, ease: [0.42, 0, 0.58, 1] }}
                onAnimationComplete={handleCoverEnterComplete}
              >
                <div className="absolute inset-0 z-20 flex items-start">
                  <div className="relative flex-1 bg-[#FF894A] p-4 sm:p-6 h-full min-w-full rounded-l-md shadow-2xl overflow-hidden border-l border-y border-white/20" />
                  {/* Map Texture Overlay */}
                  <div className="absolute inset-0 min-h-full pointer-events-none opacity-25 mix-blend-overlay">
                    <Image
                      src={folderTexture}
                      alt="Folder texture"
                      fill
                      className="object-cover"
                    />
                  </div>
                  {/* Stamp */}
                  <div className="absolute h-full w-full px-6 pt-14 pb-10 flex flex-col items-center justify-start">
                    <div className="relative z-30 text-white/85 font-mono text-xs sm:text-sm pb-5 text-center">
                      [ Scroll down or click any tab on the right to open
                      dossier ]
                    </div>
                    <div className="relative w-[65%] min-w-[200px] max-w-[520px] aspect-[3/1] z-30">
                      <Image
                        src={stampSvg}
                        alt="Not Confidential Stamp"
                        fill
                        className="object-contain -rotate-3"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Vertical Tabs (Navbar) */}
        <div className="relative flex flex-col gap-2 pt-20 -ml-5 mr-1 z-10">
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
      </div>
    </div>
  );
}
