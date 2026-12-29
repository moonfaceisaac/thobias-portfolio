"use client";

import { clsx } from "clsx";

interface FolderTabProps {
  id: string;
  label: string;
  color: string;
  isActive: boolean;
  orientation?: "horizontal" | "vertical";
  onClick: () => void;
}

export default function FolderTab({
  label,
  color,
  isActive,
  orientation = "vertical",
  onClick,
}: FolderTabProps) {
  if (orientation === "horizontal") {
    return (
      <button
        type="button"
        role="tab"
        aria-selected={isActive}
        onClick={onClick}
        style={{ backgroundColor: color }}
        className={clsx(
          "relative flex-1 h-10 pb-1.5 -mb-1.5 tab-trapezoid-top text-white font-changa text-xs tracking-wide transition-all duration-200 select-none cursor-pointer flex items-center justify-center",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-white",
          isActive
            ? "z-30"
            : "z-10 brightness-90 hover:brightness-105 hover:-translate-y-0.5",
        )}
      >
        <span className="whitespace-nowrap">{label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      onClick={onClick}
      style={{ backgroundColor: color }}
      className={clsx(
        "relative flex-1 min-h-[96px] w-15 -ml-3 pl-3 tab-trapezoid-right text-white font-changa text-base tracking-wide transition-all duration-200 select-none cursor-pointer flex items-center justify-center",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-white",
        isActive
          ? "z-30"
          : "z-10 brightness-90 hover:brightness-105 hover:translate-x-1.5",
      )}
    >
      <span className="rotate-90 whitespace-nowrap origin-center">
        {label}
      </span>
    </button>
  );
}
