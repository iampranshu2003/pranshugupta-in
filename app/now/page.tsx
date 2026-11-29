import type { Metadata } from "next";
import { getNowStatus } from "@/lib/now";
import { QuickSettings } from "@/components/quick-settings";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Now — Pranshu Gupta",
  description:
    "What I'm building, learning, and reading right now — updated from my phone.",
};

export default async function NowPage() {
  const now = await getNowStatus();

  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-6 sm:pt-10">
      <SiteHeader />

      <main className="mt-16">
        <div className="flex items-center gap-3">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Now
          </h1>
          {now.mood_emoji && (
            <span className="text-3xl" aria-hidden>
              {now.mood_emoji}
            </span>
          )}
        </div>

        <p className="mt-6 max-w-xl text-lg text-ink-muted">
          A snapshot of what I&apos;m building, learning, and reading at the
          moment — updated straight from my phone, so it&apos;s current.
        </p>

        <div className="mt-8">
          <QuickSettings now={now} />
        </div>

        <p className="mt-8 text-sm text-ink-muted">
          Inspired by{" "}
          <a
            href="https://nownownow.com/about"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink"
          >
            the /now page movement
          </a>
          .
        </p>
      </main>

      <SiteFooter />
    </div>
  );
}
