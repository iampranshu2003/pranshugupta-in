"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { site } from "@/lib/site";
import { Magnetic } from "@/components/motion-primitives";

const secondary = [
  { href: site.github, label: "GitHub" },
  { href: site.linkedin, label: "LinkedIn" },
  { href: site.medium, label: "Medium" },
];

export function ContactLinks({ className = "mt-7" }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  function copyEmail() {
    navigator.clipboard?.writeText(site.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      <Magnetic strength={0.2}>
        <a
          href={`mailto:${site.email}`}
          className="pressable inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-medium text-on-brand shadow-[0_4px_14px_-4px_rgba(31,61,255,0.5)] hover:opacity-95"
        >
          <Mail size={15} aria-hidden />
          <span>Email me</span>
        </a>
      </Magnetic>

      <button
        type="button"
        onClick={copyEmail}
        aria-label="Copy email address"
        className="pressable inline-flex items-center gap-1.5 rounded-full border border-outline bg-panel-elevated px-3.5 py-2 text-sm text-ink-muted hover:border-outline-strong hover:text-ink"
      >
        {copied ? (
          <>
            <Check size={14} className="text-live" aria-hidden />
            <span className="text-ink">Copied</span>
          </>
        ) : (
          <>
            <Copy size={14} aria-hidden />
            <span>Copy</span>
          </>
        )}
      </button>

      {secondary.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="pressable group inline-flex items-center gap-1 rounded-full border border-outline bg-panel-elevated px-3.5 py-2 text-sm font-medium text-ink-muted hover:border-outline-strong hover:text-ink"
        >
          <span>{l.label}</span>
          <ArrowUpRight
            size={14}
            aria-hidden
            className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
          />
        </a>
      ))}
    </div>
  );
}
