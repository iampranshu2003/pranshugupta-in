import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = {
  title: "Lab — Pranshu Gupta",
  description:
    "A public lab notebook: daily progress on the things I'm building, warts and all.",
};

export default function LabPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-6 sm:pt-10">
      <SiteHeader />

      <main className="mt-16">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Lab</h1>
        <p className="mt-6 max-w-xl text-lg text-ink-muted">
          A public lab notebook — a running log of what I&apos;m building, day by
          day, posted from my phone.
        </p>

        <ComingSoon>
          <p>Soon this page will hold per-project timelines, each with:</p>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            <li>daily notes and screenshots</li>
            <li>Mermaid diagrams of how things fit together</li>
            <li>recent GitHub commits</li>
            <li>live ML training metrics as charts</li>
          </ul>
          <p className="mt-4">
            For now, the projects I&apos;m working on are listed on the{" "}
            <Link href="/" className="text-primary hover:underline">
              home page
            </Link>
            .
          </p>
        </ComingSoon>
      </main>

      <SiteFooter />
    </div>
  );
}
