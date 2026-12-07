"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { LayoutGrid, RotateCcw } from "lucide-react";

const chips = [
  { label: "🏓 Table Tennis", tilt: -3 },
  { label: "📱 Kotlin & Compose", tilt: 2 },
  { label: "🤖 On-device ML", tilt: -2 },
  { label: "☕ Filter Coffee", tilt: 3 },
  { label: "🎧 Deep Work Playlists", tilt: -1.5 },
  { label: "📐 System Design", tilt: 2.5 },
  { label: "🥇 1st Place IEEE Hackathon", tilt: -2 },
  { label: "👥 VP Technocrats (250+)", tilt: 1.5 },
];

export function OffTheClock() {
  const [tidy, setTidy] = useState(true);
  const [rally, setRally] = useState(0);
  const [ballSide, setBallSide] = useState<"left" | "right">("left");

  function hitBall() {
    setBallSide((s) => (s === "left" ? "right" : "left"));
    setRally((r) => r + 1);
  }

  return (
    <div className="dot-grid rounded-[28px] border border-outline bg-panel p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">
            Off the clock.{" "}
            <span className="text-ink-soft">Mostly.</span>
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            When I&apos;m not shipping system apps, you&apos;ll find me at a
            table tennis table or tinkering with side projects.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setTidy((v) => !v)}
          className={`pressable inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
            tidy
              ? "border-brand bg-brand text-white"
              : "border-outline bg-panel-elevated text-ink hover:border-outline-strong"
          }`}
        >
          <LayoutGrid size={13} />
          <span>{tidy ? "Auto layout: ON" : "Auto layout: OFF"}</span>
        </button>
      </div>

      {/* Interactive Table Tennis mini-rally */}
      <div className="mt-6 rounded-2xl border border-outline bg-panel-elevated p-4">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-ink">
            🏓 Tap the table to rally
          </span>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-panel px-2.5 py-0.5 font-mono tabular-nums text-ink">
              Rally: {rally}
            </span>
            {rally > 0 && (
              <button
                type="button"
                onClick={() => setRally(0)}
                aria-label="Reset rally"
                className="pressable text-ink-muted hover:text-ink"
              >
                <RotateCcw size={13} />
              </button>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={hitBall}
          className="pressable relative mt-3 flex h-16 w-full items-center overflow-hidden rounded-xl border border-outline bg-[#1f3dff]/8 px-5"
        >
          {/* Center net */}
          <span
            aria-hidden
            className="absolute left-1/2 top-2 bottom-2 w-px -translate-x-1/2 border-l border-dashed border-brand/40"
          />
          {/* Left paddle */}
          <span
            aria-hidden
            className="h-8 w-1.5 shrink-0 rounded-full bg-ink"
          />
          {/* Bouncing ball */}
          <div className="relative flex-1 px-2">
            <motion.span
              animate={{
                x: ballSide === "left" ? "0%" : "calc(100% - 16px)",
                y: [0, -14, 0],
              }}
              transition={{
                x: { type: "spring", stiffness: 260, damping: 22 },
                y: { duration: 0.35, ease: "easeOut" },
              }}
              className="block size-4 rounded-full bg-brand shadow-[0_4px_12px_rgba(31,61,255,0.45)]"
            />
          </div>
          {/* Right paddle */}
          <span
            aria-hidden
            className="h-8 w-1.5 shrink-0 rounded-full bg-brand"
          />
        </button>
      </div>

      {/* Hobbies & Achievements Pills with Auto-Layout snap */}
      <div className="mt-5 flex flex-wrap gap-2.5">
        {chips.map((chip) => (
          <motion.span
            key={chip.label}
            layout
            animate={{
              rotate: tidy ? 0 : chip.tilt,
              y: tidy ? 0 : chip.tilt * 1.5,
            }}
            transition={{ type: "spring", stiffness: 360, damping: 26 }}
            className="inline-flex items-center rounded-full border border-outline bg-panel-elevated px-3.5 py-2 text-xs font-medium text-ink shadow-[0_2px_8px_-4px_rgba(20,20,20,0.08)]"
          >
            {chip.label}
          </motion.span>
        ))}
      </div>
    </div>
  );
}
