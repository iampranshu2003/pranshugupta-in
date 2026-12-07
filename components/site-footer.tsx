"use client";

import { useEffect, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { site } from "@/lib/site";

const istTimeFmt = new Intl.DateTimeFormat("en-IN", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
  timeZone: "Asia/Kolkata",
});

export function SiteFooter() {
  const [istTime, setIstTime] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const update = () => setIstTime(istTimeFmt.format(new Date()));
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  function copyEmail() {
    navigator.clipboard?.writeText(site.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <footer className="mt-24 overflow-hidden rounded-[28px] bg-brand px-6 pb-8 pt-10 text-on-brand sm:px-10 sm:pt-12">
      <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
        <div className="max-w-md">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
            <span className="relative flex size-2">
              <span className="live-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-300" />
            </span>
            <span>New Delhi, India</span>
            {istTime && (
              <span className="font-mono tabular-nums text-white/80">
                {istTime} IST
              </span>
            )}
          </div>

          <h2 className="mt-5 font-display text-2xl font-semibold leading-tight tracking-[-0.02em] sm:text-3xl">
            Always down to talk Android, system apps, or cool side projects.
          </h2>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${site.email}`}
              className="pressable inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#141414] hover:bg-white/90"
            >
              {site.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="pressable inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-2 text-sm font-medium text-white hover:bg-white/20"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 sm:flex-col sm:items-end">
          {[
            { label: "GitHub", href: site.github },
            { label: "LinkedIn", href: site.linkedin },
            { label: "Medium", href: site.medium },
            { label: "RSS", href: "/rss.xml" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={
                link.href.startsWith("http") ? "noopener noreferrer" : undefined
              }
              className="pressable group inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-white/20"
            >
              <span>{link.label}</span>
              <ArrowUpRight
                size={13}
                className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          ))}
        </div>
      </div>

      <div className="mt-12 border-t border-white/15 pt-6">
        <p className="font-display text-[clamp(3rem,11vw,8.5rem)] font-bold leading-[0.86] tracking-[-0.06em] text-white/95">
          Pranshu.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-white/75">
          <span>
            © {site.copyrightYear} {site.name} · Updated from my phone
          </span>
          <a
            href="#top"
            className="inline-flex items-center gap-1 text-white/85 hover:text-white"
          >
            <ArrowUp size={13} />
            <span>Back to top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
