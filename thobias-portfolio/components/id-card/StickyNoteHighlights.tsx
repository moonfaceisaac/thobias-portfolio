"use client";

import { motion } from "framer-motion";
import { QUICK_HIGHLIGHTS } from "@/data/portfolioData";

// Palette A — Classic Post-it Pack (flat, no gradient)
const NOTE_COLORS = ["#F9DD81", "#FF9EB5", "#B6F29E", "#9CE2FF"] as const;

// Alternating Red / Blue 3D thumbtacks
const TACK_PALETTES = [
  { base: "#F62525", shade: "#BF0B0B", top: "#E93737" }, // Red
  { base: "#3B82F6", shade: "#1D4ED8", top: "#2563EB" }, // Blue
] as const;

const NOTE_ANGLES = [
  { rest: -5, hover: 2 },
  { rest: 3.5, hover: -3 },
  { rest: -2.5, hover: 4 },
  { rest: 4.5, hover: -2.5 },
] as const;

export default function StickyNoteHighlights() {
  return (
    <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-6 max-w-3xl w-full justify-items-center">
      {QUICK_HIGHLIGHTS.map((item, i) => {
        const bg = NOTE_COLORS[i % NOTE_COLORS.length];
        const tack = TACK_PALETTES[i % TACK_PALETTES.length];
        const angle = NOTE_ANGLES[i % NOTE_ANGLES.length];

        return (
          <div
            key={item.label}
            className="relative w-36 h-36 sm:w-40 sm:h-40 select-none"
          >
            {/* Swinging flat sticky note pivoted at the thumbtack */}
            <motion.div
              className="relative w-full h-full drop-shadow-[0_8px_12px_rgba(0,0,0,0.45)]"
              style={{ transformOrigin: "50% 15%" }}
              initial={{ rotate: angle.rest }}
              whileHover={{
                rotate: angle.hover,
                y: -2,
                filter: "drop-shadow(0 14px 18px rgba(0,0,0,0.55))",
              }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
            >
              <svg
                viewBox="0 0 150 150"
                className="w-full h-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect width="150" height="150" fill={bg} />
              </svg>

              {/* Highlight text overlaid on the sticky note */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 pt-5">
                <div className="font-caladea font-bold text-xl sm:text-2xl text-[#1A1817] leading-tight">
                  {item.value}
                </div>
                <div className="font-mono text-[11px] text-[#352E28] mt-1 leading-snug">
                  {item.label}
                </div>
              </div>
            </motion.div>

            {/* Stationary 3D thumbtack pinned at top center */}
            <div
              className="absolute top-2.5 left-1/2 -translate-x-1/2 pointer-events-none z-10"
              aria-hidden="true"
            >
              <svg
                width="24"
                height="21"
                viewBox="0 0 22 19"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="9" cy="10" r="9" fill="black" fillOpacity="0.28" />
                <circle cx="10" cy="9" r="9" fill={tack.base} />
                <ellipse cx="12" cy="9" rx="7" ry="6" fill={tack.shade} />
                <circle cx="15" cy="8" r="7" fill={tack.top} />
              </svg>
            </div>
          </div>
        );
      })}
    </div>
  );
}
