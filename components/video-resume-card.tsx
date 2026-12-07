"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FileText, Play, Sparkles, X } from "lucide-react";
import { site } from "@/lib/site";

export function VideoResumeCard() {
  const [modalOpen, setModalOpen] = useState(false);
  const [resumeHint, setResumeHint] = useState(false);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
        {/* Video Resume Showcase */}
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="pressable group relative flex min-h-[230px] flex-col justify-between overflow-hidden rounded-[24px] border border-outline bg-[#141414] p-6 text-left text-white md:col-span-3"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          />

          <div className="relative flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] text-white/85 backdrop-blur-sm">
              <Sparkles size={12} />
              <span>Video resume</span>
            </span>
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[11px] tabular-nums text-white/75">
              01:00
            </span>
          </div>

          <div className="relative my-6 flex items-center gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-brand text-white shadow-[0_8px_24px_-4px_rgba(31,61,255,0.65)] transition-transform duration-200 group-hover:scale-105">
              <Play size={22} className="translate-x-0.5 fill-current" />
            </span>
            <div>
              <p className="font-display text-xl font-semibold tracking-tight text-white">
                Meet Pranshu in 60 seconds
              </p>
              <p className="mt-1 text-xs text-white/65">
                {site.videoResumeUrl
                  ? "Click to watch my intro"
                  : "Placeholder slot — upload your MP4 / YouTube link soon"}
              </p>
            </div>
          </div>

          <p className="relative font-mono text-[11px] text-white/50">
            Android · PrimeOS · KMP · On-device ML
          </p>
        </button>

        {/* PDF Resume Card */}
        <div className="flex flex-col justify-between rounded-[24px] border border-outline bg-panel p-6 md:col-span-2">
          <div>
            <div className="flex items-center justify-between">
              <span className="grid size-10 place-items-center rounded-xl border border-outline bg-panel-elevated text-ink">
                <FileText size={18} />
              </span>
              <span className="rounded-full border border-outline bg-panel-elevated px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
                PDF
              </span>
            </div>

            <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-ink">
              Resume
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
              3+ years in production Kotlin, Jetpack Compose, KMP, and PrimeOS
              system apps.
            </p>
          </div>

          <div className="mt-6">
            {site.resumeUrl ? (
              <a
                href={site.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-on-primary hover:opacity-90"
              >
                Download PDF
              </a>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setResumeHint((v) => !v)}
                  className="pressable inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-on-primary hover:opacity-90"
                >
                  Download PDF
                </button>
                {resumeHint && (
                  <p className="mt-2.5 text-center font-mono text-[11px] text-ink-muted">
                    Placeholder — drop `public/resume.pdf` to activate
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-[24px] border border-outline bg-panel-elevated shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-outline px-5 py-3.5">
                <span className="font-display text-sm font-semibold text-ink">
                  Video Resume — Pranshu Gupta
                </span>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close video modal"
                  className="pressable grid size-8 place-items-center rounded-full bg-panel text-ink-muted hover:text-ink"
                >
                  <X size={16} />
                </button>
              </div>

              {site.videoResumeUrl ? (
                <div className="aspect-video bg-black">
                  <video
                    src={site.videoResumeUrl}
                    controls
                    autoPlay
                    className="h-full w-full"
                  />
                </div>
              ) : (
                <div className="flex aspect-video flex-col items-center justify-center bg-[#141414] p-8 text-center text-white">
                  <span className="grid size-14 place-items-center rounded-full bg-brand/20 text-brand">
                    <Play size={24} className="translate-x-0.5 text-white" />
                  </span>
                  <p className="mt-4 font-display text-lg font-semibold">
                    Video Resume coming soon
                  </p>
                  <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-white/65">
                    Upload your 60-second intro video to Supabase Storage (or
                    YouTube) and paste the URL into{" "}
                    <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono">
                      lib/site.ts
                    </code>
                    .
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
