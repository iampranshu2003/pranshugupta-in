import type { Metadata } from "next";
import Link from "next/link";
import { getAllWritingItems } from "@/lib/articles";
import { site } from "@/lib/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Writing — Pranshu Gupta",
  description:
    "Articles on Android, Kotlin, coroutines, Compose, and on-device ML — published here and on Medium.",
};

// Fixed publication dates, formatted in UTC so the day never shifts by timezone.
const dateFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export default async function WritingPage() {
  const items = await getAllWritingItems();

  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-6 sm:pt-10">
      <SiteHeader />

      <main className="mt-16">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Writing
        </h1>
        <p className="mt-6 max-w-xl text-lg text-ink-muted">
          I write about Android, Kotlin, Compose, and whatever I&apos;m figuring
          out — newer posts live here, older ones are on Medium.
        </p>

        <ul className="mt-10 divide-y divide-outline border-y border-outline">
          {items.map((a) => (
            <li key={a.id} className="py-6">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-lg font-medium">
                  {a.kind === "native" ? (
                    <Link href={a.href} className="hover:text-primary">
                      {a.title}
                    </Link>
                  ) : (
                    <a
                      href={a.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary"
                    >
                      {a.title}
                    </a>
                  )}
                </h2>
                <time
                  dateTime={a.date}
                  className="shrink-0 text-sm text-ink-muted"
                >
                  {dateFmt.format(new Date(a.date))}
                </time>
              </div>
              {a.excerpt && (
                <p className="mt-2 max-w-prose text-ink-muted">{a.excerpt}</p>
              )}
              <ul className="mt-3 flex flex-wrap gap-2">
                {a.kind === "medium" && (
                  <li className="rounded-full border border-outline px-3 py-1 text-xs text-ink-muted">
                    Medium
                  </li>
                )}
                {a.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-full bg-tile px-3 py-1 text-xs font-medium"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={site.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full border border-outline px-5 py-2.5 font-medium hover:bg-panel"
          >
            Read more on Medium
          </a>
          <a
            href="/rss.xml"
            className="inline-block rounded-full border border-outline px-5 py-2.5 font-medium hover:bg-panel"
          >
            RSS feed
          </a>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
