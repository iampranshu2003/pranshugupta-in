"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Command,
  Copy,
  FlaskConical,
  Home,
  Radio,
  Search,
  User,
} from "lucide-react";
import { site } from "@/lib/site";

type PaletteItem = {
  id: string;
  label: string;
  group: "Pages" | "Connect";
  icon: React.ComponentType<{ size?: number; className?: string }>;
  action: () => void;
  external?: boolean;
};

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function navigate(href: string) {
    setOpen(false);
    setQuery("");
    router.push(href);
  }

  function openExternal(url: string) {
    setOpen(false);
    setQuery("");
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function copyEmail() {
    navigator.clipboard?.writeText(site.email);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      setOpen(false);
    }, 800);
  }

  const items: PaletteItem[] = [
    { id: "home", label: "Home", group: "Pages", icon: Home, action: () => navigate("/") },
    { id: "now", label: "Now", group: "Pages", icon: Radio, action: () => navigate("/now") },
    { id: "lab", label: "Lab", group: "Pages", icon: FlaskConical, action: () => navigate("/lab") },
    { id: "writing", label: "Writing", group: "Pages", icon: BookOpen, action: () => navigate("/writing") },
    { id: "about", label: "About", group: "Pages", icon: User, action: () => navigate("/about") },
    {
      id: "email",
      label: copied ? "Copied email!" : `Copy ${site.email}`,
      group: "Connect",
      icon: copied ? Check : Copy,
      action: copyEmail,
    },
    { id: "github", label: "GitHub", group: "Connect", icon: ArrowUpRight, action: () => openExternal(site.github), external: true },
    { id: "linkedin", label: "LinkedIn", group: "Connect", icon: ArrowUpRight, action: () => openExternal(site.linkedin), external: true },
    { id: "medium", label: "Medium", group: "Connect", icon: ArrowUpRight, action: () => openExternal(site.medium), external: true },
  ];

  const filtered = query.trim()
    ? items.filter((i) => i.label.toLowerCase().includes(query.trim().toLowerCase()))
    : items;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open command menu"
        className="pressable inline-flex items-center gap-1.5 rounded-full border border-outline bg-panel px-2.5 py-1 text-xs text-ink-muted hover:border-outline-strong hover:text-ink"
      >
        <Command size={12} aria-hidden />
        <span className="font-mono">K</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-[14vh] backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -4 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md overflow-hidden rounded-2xl border border-outline-strong bg-panel shadow-2xl"
            >
              <div className="flex items-center gap-2.5 border-b border-outline px-4 py-3">
                <Search size={15} className="shrink-0 text-ink-muted" aria-hidden />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Jump to page or action…"
                  className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
                />
                <kbd className="rounded border border-outline px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                  ESC
                </kbd>
              </div>

              <div className="max-h-72 overflow-y-auto p-2">
                {filtered.length === 0 ? (
                  <p className="px-3 py-6 text-center text-sm text-ink-muted">
                    No matching commands
                  </p>
                ) : (
                  <ul className="space-y-0.5">
                    {filtered.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={item.action}
                            className="pressable flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-ink hover:bg-tile"
                          >
                            <span className="flex items-center gap-2.5">
                              <Icon size={15} className="text-ink-muted" />
                              <span>{item.label}</span>
                            </span>
                            <span className="font-mono text-[11px] text-ink-muted">
                              {item.group}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
