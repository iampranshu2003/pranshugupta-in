"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Camera, CheckCircle2, Smartphone, Split, WifiOff } from "lucide-react";

type AppId = "airsplit" | "protein";

const apps: Record<
  AppId,
  {
    name: string;
    badge: string;
    subtitle: string;
    stack: string[];
    accent: string;
  }
> = {
  airsplit: {
    name: "AirSplit",
    badge: "KMP · Android & iOS",
    subtitle: "Offline-first group & trip expense splitter with smart settle-up.",
    stack: ["Kotlin Multiplatform", "Compose", "SQLDelight", "Koin"],
    accent: "#1f3dff",
  },
  protein: {
    name: "Protein Tracker",
    badge: "On-device ML",
    subtitle: "Estimate meal protein from a photo or label scan — right on the phone.",
    stack: ["Kotlin", "Jetpack Compose", "On-device ML"],
    accent: "#16a34a",
  },
};

export function PhonePreview() {
  const [active, setActive] = useState<AppId>("airsplit");
  const app = apps[active];

  return (
    <div className="dot-grid overflow-hidden rounded-[28px] border border-outline bg-panel p-6 sm:p-8">
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
        {/* Left copy + switcher */}
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-outline bg-panel-elevated px-3 py-1 font-mono text-[11px] text-ink-muted">
            <Smartphone size={12} />
            <span>Currently building</span>
          </span>

          <div className="mt-4 inline-flex rounded-full border border-outline bg-panel-elevated p-1">
            {(["airsplit", "protein"] as const).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setActive(id)}
                className={`pressable rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active === id
                    ? "bg-primary text-on-primary"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {apps[id].name}
              </button>
            ))}
          </div>

          <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-ink">
            {app.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {app.subtitle}
          </p>

          <ul className="mt-4 flex flex-wrap gap-1.5">
            {app.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-outline bg-panel-elevated px-2.5 py-1 font-mono text-[11px] text-ink-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {/* Right Android phone frame preview */}
        <div className="flex justify-center">
          <div className="w-full max-w-[270px] rounded-[34px] border-[6px] border-[#1f1f26] bg-panel-elevated p-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.45)]">
            {/* Minimal camera punch-hole */}
            <div className="mx-auto mb-3 h-2.5 w-2.5 rounded-full bg-[#141414]" />

            <AnimatePresence mode="wait">
              {active === "airsplit" ? (
                <motion.div
                  key="airsplit"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-mono text-[10px] text-ink-muted">
                        GOA TRIP · 4 FRIENDS
                      </p>
                      <p className="font-display text-base font-semibold text-ink">
                        ₹18,450 total
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-panel px-2 py-0.5 font-mono text-[10px] text-ink-muted">
                      <WifiOff size={10} />
                      Offline
                    </span>
                  </div>

                  <div className="rounded-2xl bg-brand p-3.5 text-white">
                    <p className="text-[11px] text-white/75">You are owed</p>
                    <p className="mt-0.5 font-display text-2xl font-bold tabular-nums">
                      ₹3,240
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    {[
                      { item: "Beach shack dinner", amt: "₹4,800" },
                      { item: "Scooter rentals", amt: "₹2,400" },
                    ].map((row) => (
                      <div
                        key={row.item}
                        className="flex items-center justify-between rounded-xl border border-outline bg-panel px-3 py-2 text-xs"
                      >
                        <span className="flex items-center gap-1.5 text-ink">
                          <Split size={12} className="text-brand" />
                          {row.item}
                        </span>
                        <span className="font-mono font-medium tabular-nums text-ink">
                          {row.amt}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="protein"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-mono text-[10px] text-ink-muted">
                        DAILY TARGET
                      </p>
                      <p className="font-display text-base font-semibold text-ink">
                        96 / 130g
                      </p>
                    </div>
                    <span className="grid size-7 place-items-center rounded-full bg-panel text-ink">
                      <Camera size={13} />
                    </span>
                  </div>

                  <div className="rounded-2xl border border-outline bg-panel p-3.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-ink">
                        Paneer bhurji + 2 roti
                      </span>
                      <span className="font-mono font-semibold text-live">
                        +34g
                      </span>
                    </div>
                    <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-tile">
                      <div className="h-full w-[74%] rounded-full bg-live" />
                    </div>
                    <p className="mt-2 flex items-center gap-1 font-mono text-[10px] text-ink-muted">
                      <CheckCircle2 size={11} className="text-live" />
                      On-device inference · 42ms
                    </p>
                  </div>

                  <div className="rounded-xl border border-outline px-3 py-2 text-center font-mono text-[10px] text-ink-muted">
                    Placeholder preview — real screenshots soon
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Android gesture pill */}
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-outline-strong" />
          </div>
        </div>
      </div>
    </div>
  );
}
