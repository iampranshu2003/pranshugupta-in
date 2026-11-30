"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { motion } from "motion/react";
import { site } from "@/lib/site";
import { CommandPalette } from "@/components/command-palette";

function NavLinks() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-1 text-sm">
      {site.nav.map((item) => {
        const active =
          pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`relative rounded-full px-3 py-1.5 transition-colors ${
              active ? "text-ink" : "text-ink-muted hover:text-ink"
            }`}
          >
            {active && (
              <motion.span
                layoutId="nav-pill"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute inset-0 -z-10 rounded-full border border-outline bg-panel"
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
    <nav className="flex items-center gap-1 text-sm text-ink-muted">
      {site.nav.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="rounded-full px-3 py-1.5 hover:text-ink"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 -mx-5 bg-surface/80 px-5 py-4 backdrop-blur-md">
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/"
          className="pressable text-sm font-semibold tracking-tight text-ink"
        >
          {site.name}
        </Link>
        <div className="flex items-center gap-2">
          <Suspense fallback={<StaticNavFallback />}>
            <NavLinks />
          </Suspense>
          <div className="hidden sm:block">
            <CommandPalette />
          </div>
        </div>
      </div>
    </header>
  );
}
