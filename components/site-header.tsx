"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { site } from "@/lib/site";
import { CommandPalette } from "@/components/command-palette";
import { ThemeToggle } from "@/components/theme-toggle";

function NavLinks() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-0.5 rounded-full border border-outline bg-panel-elevated/90 p-1 text-sm shadow-[0_2px_12px_-4px_rgba(20,20,20,0.08)] backdrop-blur-md">
      {site.nav.map((item) => {
        const active =
          pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`relative rounded-full px-3 py-1 transition-colors ${
              active ? "font-medium text-ink" : "text-ink-muted hover:text-ink"
            }`}
          >
            {active && (
              <motion.span
                layoutId="nav-pill"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute inset-0 -z-10 rounded-full bg-panel"
              />
            )}
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function StaticNavFallback() {
  return (
    <nav className="flex items-center gap-0.5 rounded-full border border-outline bg-panel-elevated/90 p-1 text-sm text-ink-muted">
      {site.nav.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="rounded-full px-3 py-1 hover:text-ink"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function SiteHeader() {
  const [copied, setCopied] = useState(false);

  function copyEmail() {
    navigator.clipboard?.writeText(site.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <header className="sticky top-0 z-40 -mx-5 bg-surface/80 px-5 py-4 backdrop-blur-md">
      <div className="flex items-center justify-between gap-2">
        <Link
          href="/"
          className="pressable inline-flex items-center gap-2 rounded-full border border-outline bg-panel-elevated px-2.5 py-1.5 text-sm font-semibold tracking-tight text-ink shadow-[0_2px_10px_-4px_rgba(20,20,20,0.08)]"
        >
          <span className="grid size-6 place-items-center rounded-full bg-primary font-display text-[11px] font-bold text-on-primary">
            {site.shortName}
          </span>
          <span className="hidden pr-1 sm:inline">{site.name}</span>
        </Link>

        <Suspense fallback={<StaticNavFallback />}>
          <NavLinks />
        </Suspense>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <button
            type="button"
            onClick={copyEmail}
            className="pressable hidden items-center gap-1.5 rounded-full bg-brand px-3.5 py-1.5 text-xs font-medium text-on-brand shadow-[0_2px_12px_-3px_rgba(31,61,255,0.45)] hover:opacity-95 md:inline-flex"
          >
            {copied ? (
              <>
                <Check size={13} aria-hidden />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy size={13} aria-hidden />
                <span>Copy email</span>
              </>
            )}
          </button>
          <div className="hidden sm:block">
            <CommandPalette />
          </div>
        </div>
      </div>
    </header>
  );
}
