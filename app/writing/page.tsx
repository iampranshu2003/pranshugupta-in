import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Rss } from "lucide-react";
import { getAllWritingItems } from "@/lib/articles";
import { site } from "@/lib/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/motion-primitives";

export const metadata: Metadata = {
  title: "Writing — Pranshu Gupta",
  description:
    "Articles on Android, Kotlin, coroutines, Compose, and on-device ML — published here and on Medium.",
};

const dateFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export default async function WritingPage() {
  const items = await getAllWritingItems();

  return (
    <div className="mx-auto max-w-3xl px-5 pb-20 pt-2">
      <SiteHeader />

      <main className="mt-12 sm:mt-16">
        <Reveal delay={0.02}>
          <div className="flex items-baseline justify-between gap-4">
            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
              Writing
            </h1>
            <a
              href="/rss.xml"
              className="pressable inline-flex items-center gap-1.5 rounded-full border border-outline bg-panel px-3 py-1 text-xs text-ink-muted hover:border-outline-strong hover:text-ink"
            >
              <Rss size={12} aria-hidden />
              <span>RSS</span>
            </a>
          </div>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
            Notes on Android, Kotlin, Compose, and whatever I&apos;m figuring
            out — newer posts live here, older ones are on Medium.
          </p>
        </Reveal>

        <Reveal delay={0.09}>
          <ul className="mt-10 divide-y divide-outline border-y border-outline">
            {items.map((a) => {
              const content = (
                <div className="group -mx-3 rounded-xl px-3 py-5 transition-colors hover:bg-tile">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h2 className="inline-flex items-center gap-1.5 text-base font-medium text-ink">
                      <span>{a.title}</span>
                      {a.kind === "medium" && (
                        <ArrowUpRight
                          size={14}
                          aria-hidden
                          className="shrink-0 text-ink-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                        />
                      )}
                    </h2>
                    <time
                      dateTime={a.date}
                      className="shrink-0 font-mono text-xs tabular-nums text-ink-muted"
                    >
                      {dateFmt.format(new Date(a.date))}
                    </time>
                  </div>
                  {a.excerpt && (
                    <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-ink-muted">
                      {a.excerpt}
                    </p>
                  )}
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {a.kind === "medium" && (
                      <li className="rounded-md border border-outline px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                        Medium
                      </li>
                    )}
                    {a.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-md border border-outline bg-panel px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              );

              return (
                <li key={a.id}>
                  {a.kind === "native" ? (
                    <Link href={a.href} className="block">
                      {content}
                    </Link>
                  ) : (
                    <a
                      href={a.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      {content}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.15} className="mt-8">
          <a
            href={site.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="pressable group inline-flex items-center gap-1.5 rounded-full border border-outline bg-panel px-4 py-2 text-sm font-medium text-ink-muted hover:border-outline-strong hover:text-ink"
          >
            <span>Read more on Medium</span>
            <ArrowUpRight
              size={14}
              aria-hidden
              className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </Reveal>
      </main>

      <SiteFooter />
    </div>
  );
}
