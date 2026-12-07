"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Camera, CheckCircle2, Smartphone, Split, WifiOff, Layers } from "lucide-react";
import type { Project } from "@/lib/projects";
import { Magnetic } from "@/components/motion-primitives";

type ShowcaseCard = {
  slug: string;
  href: string;
  category: string;
  title: string;
  subhead: string;
  summary: string;
  stack: string[];
  metricValue: string;
  metricLabel: string;
  ctaLabel: string;
  variant: "light" | "dark" | "stone";
  visual: "airsplit" | "protein" | "control" | "template";
};

function buildCards(dbProjects: Project[]): ShowcaseCard[] {
  const bySlug = new Map(dbProjects.map((p) => [p.slug, p]));
  const airsplit = bySlug.get("airsplit");
  const protein = bySlug.get("protein-tracker");
  const website = bySlug.get("pranshugupta-in");

  return [
    {
      slug: "airsplit",
      href: "/projects/airsplit",
      category: "KMP · Android & iOS",
      title: airsplit?.title ?? "AirSplit",
      subhead: "Offline-first trip & group expense splitter",
      summary:
        airsplit?.summary ??
        "An offline-first expense splitting app for trips and groups across Android and iOS, with voice entry, trip analytics, and smart settle-up.",
      stack: airsplit?.stack.length
        ? airsplit.stack
        : ["Kotlin Multiplatform", "Compose", "SQLDelight", "Koin"],
      metricValue: "22",
      metricLabel: "screens designed · Android & iOS",
      ctaLabel: "View project",
      variant: "light",
      visual: "airsplit",
    },
    {
      slug: "protein-tracker",
      href: "/projects/protein-tracker",
      category: "On-device ML · Android",
      title: protein?.title ?? "Protein Tracker",
      subhead: "Meal photo & nutrition label scanner running locally",
      summary:
        protein?.summary ??
        "A free Android app that estimates protein from a photo of your meal or a scan of its label, with the model running directly on the phone.",
      stack: protein?.stack.length
        ? protein.stack
        : ["Kotlin", "Jetpack Compose", "On-device ML"],
      metricValue: "42ms",
      metricLabel: "on-device inference · zero cloud cost",
      ctaLabel: "View project",
      variant: "dark",
      visual: "protein",
    },
    {
      slug: "pranshugupta-in",
      href: "/projects/pranshugupta-in",
      category: "Full-stack · Next.js + Kotlin",
      title: website?.title ?? "Phone-Controlled Site",
      subhead: "Portfolio & lab notebook driven by my own Android app",
      summary:
        website?.summary ??
        "My portfolio and public lab notebook. I update status, progress logs, and articles straight from a custom Kotlin + Compose app.",
      stack: website?.stack.length
        ? website.stack
        : ["Next.js 16", "Supabase", "Kotlin", "Webhooks"],
      metricValue: "<3s",
      metricLabel: "from phone tap to live site update",
      ctaLabel: "View project",
      variant: "stone",
      visual: "control",
    },
    {
      slug: "template-showcase",
      href: "/lab",
      category: "Template Slot · Replace Soon",
      title: "Next Flagship App",
      subhead: "Placeholder case study card — ready for your next build",
      summary:
        "Use this slot for your next Android / KMP app, PrimeOS system-UI showcase, or open-source library with real screenshots and benchmarks.",
      stack: ["Kotlin", "Jetpack Compose", "Architecture", "Benchmarks"],
      metricValue: "04",
      metricLabel: "template slot · swap anytime",
      ctaLabel: "Open Lab",
      variant: "light",
      visual: "template",
    },
  ];
}

function CardVisual({ kind }: { kind: ShowcaseCard["visual"] }) {
  if (kind === "airsplit") {
    return (
      <div className="relative flex h-full min-h-[300px] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#111218] p-6 sm:p-10">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />
        <div className="relative w-full max-w-[290px] rounded-[30px] border-[5px] border-[#262730] bg-white p-4 text-[#141414] shadow-2xl transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <div className="mx-auto mb-3 h-2 w-2 rounded-full bg-[#141414]" />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-[10px] text-[#6b6b66]">
                GOA TRIP · 4 FRIENDS
              </p>
              <p className="font-display text-lg font-bold">₹18,450 total</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#f5f5f3] px-2.5 py-0.5 font-mono text-[10px] text-[#6b6b66]">
              <WifiOff size={10} />
              Offline
            </span>
          </div>
          <div className="mt-3 rounded-2xl bg-[#1f3dff] p-4 text-white">
            <p className="text-[11px] text-white/75">You are owed</p>
            <p className="mt-0.5 font-display text-3xl font-bold tabular-nums">
              ₹3,240
            </p>
          </div>
          <div className="mt-3 space-y-2">
            {[
              { name: "Beach shack dinner", amt: "₹4,800" },
              { name: "Scooter rentals", amt: "₹2,400" },
              { name: "Ferry tickets", amt: "₹1,250" },
            ].map((r) => (
              <div
                key={r.name}
                className="flex items-center justify-between rounded-xl border border-[#e6e6e1] bg-[#f5f5f3] px-3 py-2 text-xs"
              >
                <span className="flex items-center gap-1.5 font-medium">
                  <Split size={12} className="text-[#1f3dff]" />
                  {r.name}
                </span>
                <span className="font-mono font-semibold tabular-nums">
                  {r.amt}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (kind === "protein") {
    return (
      <div className="relative flex h-full min-h-[300px] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#1a1c24] p-6 sm:p-10">
        <div className="relative w-full max-w-[300px] rounded-[28px] border border-white/10 bg-[#0e0f13] p-5 text-white shadow-2xl transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-[10px] text-white/50">
                DAILY PROTEIN TARGET
              </p>
              <p className="font-display text-2xl font-bold tabular-nums">
                96 <span className="text-white/40">/ 130g</span>
              </p>
            </div>
            <span className="grid size-9 place-items-center rounded-full bg-white/10 text-white">
              <Camera size={16} />
            </span>
          </div>
          <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium">Paneer bhurji + 2 roti</span>
              <span className="font-mono font-semibold text-emerald-400">
                +34g
              </span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[74%] rounded-full bg-emerald-400" />
            </div>
            <p className="mt-2.5 flex items-center gap-1.5 font-mono text-[10px] text-white/60">
              <CheckCircle2 size={12} className="text-emerald-400" />
              On-device TFLite model · 42ms
            </p>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center font-mono text-[10px]">
            <div className="rounded-xl bg-white/5 p-2">
              <p className="text-white/45">Carbs</p>
              <p className="mt-0.5 font-semibold text-white">48g</p>
            </div>
            <div className="rounded-xl bg-white/5 p-2">
              <p className="text-white/45">Fats</p>
              <p className="mt-0.5 font-semibold text-white">16g</p>
            </div>
            <div className="rounded-xl bg-white/5 p-2">
              <p className="text-white/45">Kcal</p>
              <p className="mt-0.5 font-semibold text-white">472</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "control") {
    return (
      <div className="relative flex h-full min-h-[300px] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#1f3dff] p-6 text-white sm:p-10">
        <div className="w-full max-w-[340px] space-y-3 transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <div className="flex items-center justify-between rounded-2xl bg-white/15 px-4 py-3 backdrop-blur-md">
            <span className="flex items-center gap-2 text-xs font-medium">
              <Smartphone size={15} />
              Pranshu Control (Android)
            </span>
            <span className="rounded-full bg-emerald-400/25 px-2 py-0.5 font-mono text-[10px] text-emerald-200">
              POST · 200 OK
            </span>
          </div>
          <div className="rounded-2xl bg-white p-4 text-[#141414] shadow-xl">
            <p className="font-mono text-[10px] text-[#6b6b66]">
              SUPABASE WEBHOOK → /api/revalidate
            </p>
            <p className="mt-1.5 font-display text-lg font-bold leading-snug">
              Tap Save on phone. Website cache refreshes worldwide in seconds.
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[10px]">
              <span className="rounded-md bg-[#f5f5f3] px-2 py-1 text-[#141414]">
                &quot;use cache&quot;
              </span>
              <span className="rounded-md bg-[#f5f5f3] px-2 py-1 text-[#141414]">
                RLS owner-only
              </span>
              <span className="rounded-md bg-[#f5f5f3] px-2 py-1 text-[#141414]">
                ₹0 free tier
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dot-grid relative flex h-full min-h-[300px] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-outline-strong bg-surface p-8 text-center">
      <span className="grid size-12 place-items-center rounded-2xl border border-outline bg-panel text-ink-muted transition-transform duration-500 group-hover:scale-105">
        <Layers size={22} />
      </span>
      <p className="mt-4 font-display text-lg font-semibold text-ink">
        Drop real app screenshots here
      </p>
      <p className="mt-1 max-w-xs text-xs leading-relaxed text-ink-muted">
        Template showcase slot — swap with your next Android / KMP project image
        whenever ready.
      </p>
    </div>
  );
}

function DeckCard({
  card,
  index,
  total,
  isLast,
}: {
  card: ShowcaseCard;
  index: number;
  total: string;
  isLast: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 110px", "end 110px"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, isLast ? 1 : 0.965]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, isLast ? 1 : 0.84]);

  const num = String(index + 1).padStart(2, "0");
  const isDark = card.variant === "dark";
  const isStone = card.variant === "stone";

  const shellClass = isDark
    ? "border-white/10 bg-[#111114] text-[#f4f4f5]"
    : isStone
      ? "border-outline bg-tile text-ink"
      : "border-outline bg-panel-elevated text-ink";

  const mutedClass = isDark ? "text-[#9a9aa3]" : "text-ink-muted";
  const pillClass = isDark
    ? "border-white/15 bg-white/5 text-[#d4d4d8]"
    : "border-outline-strong bg-panel text-ink";
  const ctaClass = isDark
    ? "bg-white text-[#111114] hover:bg-white/90"
    : "bg-primary text-on-primary hover:opacity-90";
  const dividerClass = isDark ? "border-white/10" : "border-outline";

  return (
    <motion.article
      ref={ref}
      style={reduced ? undefined : { scale, opacity }}
      className={`group origin-top rounded-[26px] border p-3 shadow-[0_18px_50px_-28px_rgba(0,0,0,0.22)] will-change-transform lg:sticky lg:top-24 ${shellClass}`}
    >
      <div className="grid grid-cols-1 gap-4 lg:min-h-[480px] lg:grid-cols-[0.86fr_1.14fr] lg:gap-5">
        {/* Left Editorial Info Column */}
        <div className="flex flex-col justify-between p-4 sm:p-6">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className={`font-mono text-xs ${mutedClass}`}>
                {num} / {total} · {card.category}
              </span>
            </div>

            <h3 className="mt-6 font-display text-4xl font-semibold leading-[0.92] tracking-[-0.05em] sm:text-5xl lg:text-[3.4rem]">
              {card.title}
            </h3>

            <p className={`mt-3 font-mono text-xs ${mutedClass}`}>
              {card.subhead}
            </p>

            <p
              className={`mt-4 max-w-[38ch] text-sm leading-relaxed sm:text-base ${mutedClass}`}
            >
              {card.summary}
            </p>

            <ul className="mt-5 flex flex-wrap gap-1.5">
              {card.stack.map((tech) => (
                <li
                  key={tech}
                  className={`rounded-full border px-3 py-1 font-mono text-[11px] ${pillClass}`}
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom KPI + CTA Bar */}
          <div
            className={`mt-8 flex flex-wrap items-end justify-between gap-4 border-t pt-5 ${dividerClass}`}
          >
            <div>
              <p className="font-display text-3xl font-bold leading-none tracking-[-0.05em] text-brand sm:text-4xl">
                {card.metricValue}
              </p>
              <p className={`mt-1.5 font-mono text-[11px] ${mutedClass}`}>
                {card.metricLabel}
              </p>
            </div>

            <Magnetic strength={0.18}>
              <Link
                href={card.href}
                className={`pressable group/btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium ${ctaClass}`}
              >
                <span>{card.ctaLabel}</span>
                <span className="relative inline-flex size-4 overflow-hidden">
                  <ArrowUpRight
                    size={16}
                    aria-hidden
                    className="transition-transform duration-200 ease-out group-hover/btn:-translate-y-4 group-hover/btn:translate-x-4"
                  />
                  <ArrowUpRight
                    size={16}
                    aria-hidden
                    className="absolute inset-0 -translate-x-4 translate-y-4 transition-transform duration-200 ease-out group-hover/btn:translate-x-0 group-hover/btn:translate-y-0"
                  />
                </span>
              </Link>
            </Magnetic>
          </div>
        </div>

        {/* Right Visual Showcase Column */}
        <div className="flex">
          <CardVisual kind={card.visual} />
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectDeck({ projects }: { projects: Project[] }) {
  const cards = buildCards(projects);
  const total = String(cards.length).padStart(2, "0");

  return (
    <div className="space-y-6">
      {cards.map((card, idx) => (
        <DeckCard
          key={card.slug}
          card={card}
          index={idx}
          total={total}
          isLast={idx === cards.length - 1}
        />
      ))}
    </div>
  );
}
