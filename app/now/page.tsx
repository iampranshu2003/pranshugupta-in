import type { Metadata } from "next";
import { getNowStatus } from "@/lib/now";
import { QuickSettings } from "@/components/quick-settings";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/motion-primitives";

export const metadata: Metadata = {
  title: "Now — Pranshu Gupta",
  description:
    "What I'm building, learning, and reading right now — updated from my phone.",
};

export default async function NowPage() {
  const now = await getNowStatus();

  return (
    <div className="mx-auto max-w-3xl px-5 pb-20 pt-2">
      <SiteHeader />

      <main className="mt-12 sm:mt-16">
        <Reveal delay={0.02}>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
              Now
            </h1>
            {now.mood_emoji && (
              <span className="text-2xl" aria-hidden>
                {now.mood_emoji}
              </span>
            )}
          </div>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
            A snapshot of what I&apos;m building, learning, and reading at the
            moment — updated straight from my phone, so it&apos;s current.
          </p>
        </Reveal>

        <Reveal delay={0.09} className="mt-8">
          <QuickSettings now={now} />
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-8 text-xs text-ink-muted">
            Inspired by{" "}
            <a
              href="https://nownownow.com/about"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-outline-strong underline-offset-4 hover:text-ink"
            >
              the /now page movement
            </a>
            .
          </p>
        </Reveal>
      </main>

      <SiteFooter />
    </div>
  );
}
