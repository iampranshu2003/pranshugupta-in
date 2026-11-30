import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getProjects } from "@/lib/projects";
import { getLogActivityCounts, getRecentLogs } from "@/lib/logs";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { LogEntryItem } from "@/components/log-entry";
import { ActivityHeatmap } from "@/components/activity-heatmap";
import { Reveal, SpotlightCard } from "@/components/motion-primitives";

export const metadata: Metadata = {
  title: "Lab — Pranshu Gupta",
  description:
    "A public lab notebook: projects I'm building and a running log of daily progress.",
};

export default async function LabPage() {
  const [projects, recentLogs, activityCounts] = await Promise.all([
    getProjects(),
    getRecentLogs(15),
    getLogActivityCounts(),
  ]);

  return (
    <div className="mx-auto max-w-3xl px-5 pb-20 pt-2">
      <SiteHeader />

      <main className="mt-12 sm:mt-16">
        <Reveal delay={0.02}>
          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
            Lab
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
            A public lab notebook — projects I&apos;m actively building and a
            running log of daily progress, posted from my phone.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <ActivityHeatmap counts={activityCounts} />
        </Reveal>

        <Reveal delay={0.14}>
          <section className="mt-14" aria-labelledby="lab-projects">
            <h2
              id="lab-projects"
              className="text-sm font-medium tracking-tight text-ink-muted"
            >
              Projects
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3">
              {projects.map((p) => (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className="pressable group block"
                >
                  <SpotlightCard className="p-5">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="inline-flex items-center gap-1.5 text-base font-medium text-ink">
                        <span>{p.title}</span>
                        <ArrowUpRight
                          size={15}
                          aria-hidden
                          className="text-ink-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                        />
                      </h3>
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-outline bg-tile px-2.5 py-0.5 text-xs capitalize text-ink-muted">
                        <span
                          aria-hidden
                          className={`size-1.5 rounded-full ${
                            p.status === "building"
                              ? "bg-live"
                              : "bg-ink-muted"
                          }`}
                        />
                        {p.status}
                      </span>
                    </div>
                    {p.summary && (
                      <p className="mt-2 max-w-prose text-sm leading-relaxed text-ink-muted">
                        {p.summary}
                      </p>
                    )}
                    {p.stack.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {p.stack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-outline bg-tile px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    )}
                  </SpotlightCard>
                </Link>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal delay={0.2}>
          <section className="mt-14" aria-labelledby="recent-logs">
            <h2
              id="recent-logs"
              className="text-sm font-medium tracking-tight text-ink-muted"
            >
              Recent logs
            </h2>

            {recentLogs.length > 0 ? (
              <ol className="mt-6 space-y-8 border-l border-outline pl-6">
                {recentLogs.map((log) => (
                  <LogEntryItem key={log.id} log={log} project={log.project} />
                ))}
              </ol>
            ) : (
              <SpotlightCard className="mt-4 p-5">
                <p className="max-w-prose text-sm leading-relaxed text-ink-muted">
                  No lab logs published yet. As soon as I start posting progress
                  entries from my phone, the latest notes, screenshots,
                  diagrams, and metrics will show up here.
                </p>
              </SpotlightCard>
            )}
          </section>
        </Reveal>
      </main>

      <SiteFooter />
    </div>
  );
}
