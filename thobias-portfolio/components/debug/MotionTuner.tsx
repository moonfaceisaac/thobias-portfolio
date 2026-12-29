"use client";

import { useState } from "react";

export type EasePresetKey = "smooth" | "classic" | "expo" | "weighted";

export const EASE_PRESETS: Record<
  EasePresetKey,
  { label: string; value: [number, number, number, number] }
> = {
  smooth: { label: "Smooth Out", value: [0.25, 0.9, 0.3, 1] },
  classic: { label: "Classic In-Out", value: [0.42, 0, 0.58, 1] },
  expo: { label: "Silky Expo", value: [0.16, 1, 0.3, 1] },
  weighted: { label: "Weighted Cubic", value: [0.33, 1, 0.68, 1] },
};

export interface MotionConfigState {
  cardStiffness: number;
  cardDamping: number;
  cardMass: number;
  clipStiffness: number;
  clipDamping: number;
  coverDuration: number;
  coverEase: EasePresetKey;
}

export const DEFAULT_MOTION_CONFIG: MotionConfigState = {
  cardStiffness: 60,
  cardDamping: 16,
  cardMass: 1.05,
  clipStiffness: 50,
  clipDamping: 21,
  coverDuration: 0.8,
  coverEase: "classic",
};

interface MotionTunerProps {
  config: MotionConfigState;
  onChange: (next: MotionConfigState) => void;
  onTestCards: () => void;
  onTestDossier: () => void;
}

export default function MotionTuner({
  config,
  onChange,
  onTestCards,
  onTestDossier,
}: MotionTunerProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Strictly dev-only: never renders in production builds
  if (process.env.NODE_ENV !== "development") return null;

  const update = <K extends keyof MotionConfigState>(
    key: K,
    value: MotionConfigState[K],
  ) => {
    onChange({ ...config, [key]: value });
  };

  const handleCopy = async () => {
    const payload = {
      cards: {
        stiffness: config.cardStiffness,
        damping: config.cardDamping,
        mass: config.cardMass,
      },
      paperclip: {
        stiffness: config.clipStiffness,
        damping: config.clipDamping,
      },
      dossierCover: {
        duration: config.coverDuration,
        easePreset: config.coverEase,
        ease: EASE_PRESETS[config.coverEase].value,
      },
    };
    try {
      await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-[90] font-mono text-xs">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="px-3.5 py-2 rounded-full bg-[#181717]/95 text-white border border-white/20 shadow-xl hover:border-[#FF894A] transition cursor-pointer"
        >
          ⚙ Motion Tuner
        </button>
      ) : (
        <div className="w-76 rounded-lg bg-[#181717]/95 text-white border border-white/20 shadow-2xl backdrop-blur-md p-4 space-y-3.5">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="font-bold text-[#FF894A]">⚙ Motion Tuner (Dev)</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-white/60 hover:text-white cursor-pointer px-1"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onTestCards}
              className="py-1.5 rounded bg-white/10 hover:bg-white/20 transition cursor-pointer"
            >
              Toggle Cards
            </button>
            <button
              type="button"
              onClick={onTestDossier}
              className="py-1.5 rounded bg-white/10 hover:bg-white/20 transition cursor-pointer"
            >
              Toggle Dossier
            </button>
          </div>

          <div className="space-y-2 border-t border-white/10 pt-2.5">
            <div className="text-[11px] text-white/60 uppercase tracking-wider">
              Hero Cards Spring
            </div>
            <label className="block">
              <div className="flex justify-between">
                <span>Stiffness</span>
                <span className="text-[#81F871]">{config.cardStiffness}</span>
              </div>
              <input
                type="range"
                min={40}
                max={320}
                step={5}
                value={config.cardStiffness}
                onChange={(e) => update("cardStiffness", Number(e.target.value))}
                className="w-full accent-[#FF894A]"
              />
            </label>
            <label className="block">
              <div className="flex justify-between">
                <span>Damping</span>
                <span className="text-[#81F871]">{config.cardDamping}</span>
              </div>
              <input
                type="range"
                min={8}
                max={45}
                step={1}
                value={config.cardDamping}
                onChange={(e) => update("cardDamping", Number(e.target.value))}
                className="w-full accent-[#FF894A]"
              />
            </label>
            <label className="block">
              <div className="flex justify-between">
                <span>Mass</span>
                <span className="text-[#81F871]">{config.cardMass.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={2.5}
                step={0.05}
                value={config.cardMass}
                onChange={(e) => update("cardMass", Number(e.target.value))}
                className="w-full accent-[#FF894A]"
              />
            </label>
          </div>

          <div className="space-y-2 border-t border-white/10 pt-2.5">
            <div className="text-[11px] text-white/60 uppercase tracking-wider">
              Paperclip Spring
            </div>
            <label className="block">
              <div className="flex justify-between">
                <span>Stiffness</span>
                <span className="text-[#81F871]">{config.clipStiffness}</span>
              </div>
              <input
                type="range"
                min={40}
                max={320}
                step={5}
                value={config.clipStiffness}
                onChange={(e) => update("clipStiffness", Number(e.target.value))}
                className="w-full accent-[#FF894A]"
              />
            </label>
            <label className="block">
              <div className="flex justify-between">
                <span>Damping</span>
                <span className="text-[#81F871]">{config.clipDamping}</span>
              </div>
              <input
                type="range"
                min={8}
                max={45}
                step={1}
                value={config.clipDamping}
                onChange={(e) => update("clipDamping", Number(e.target.value))}
                className="w-full accent-[#FF894A]"
              />
            </label>
          </div>

          <div className="space-y-2 border-t border-white/10 pt-2.5">
            <div className="text-[11px] text-white/60 uppercase tracking-wider">
              Dossier Cover Flip
            </div>
            <label className="block">
              <div className="flex justify-between">
                <span>Duration</span>
                <span className="text-[#81F871]">
                  {config.coverDuration.toFixed(2)}s
                </span>
              </div>
              <input
                type="range"
                min={0.3}
                max={2.0}
                step={0.05}
                value={config.coverDuration}
                onChange={(e) => update("coverDuration", Number(e.target.value))}
                className="w-full accent-[#FF894A]"
              />
            </label>
            <label className="block">
              <span className="block mb-1">Easing Curve</span>
              <select
                value={config.coverEase}
                onChange={(e) =>
                  update("coverEase", e.target.value as EasePresetKey)
                }
                className="w-full rounded bg-[#2A2828] border border-white/15 px-2 py-1 text-white"
              >
                {Object.entries(EASE_PRESETS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex gap-2 pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={() => onChange(DEFAULT_MOTION_CONFIG)}
              className="flex-1 py-1.5 rounded bg-white/10 hover:bg-white/20 transition cursor-pointer"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="flex-1 py-1.5 rounded bg-[#FF894A] text-[#1A1817] font-bold hover:brightness-110 transition cursor-pointer"
            >
              {copied ? "Copied ✓" : "Copy Values"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
