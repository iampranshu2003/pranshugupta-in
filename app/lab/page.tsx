import type { Metadata } from "next";
import Link from "next/link";
import { getProjects } from "@/lib/projects";
import { getLogActivityCounts, getRecentLogs } from "@/lib/logs";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { LogEntryItem } from "@/components/log-entry";
import { ActivityHeatmap } from "@/components/activity-heatmap";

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
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-6 sm:pt-10">
      <SiteHeader />

      <main className="mt-16">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Lab
        </h1>
        <p className="mt-6 max-w-xl text-lg text-ink-muted">
          A public lab notebook — projects I&apos;m actively building and a
          running log of daily progress, posted from my phone.
        </p>

        <ActivityHeatmap counts={activityCounts} />

        <section className="mt-14" aria-labelledby="lab-projects">
          <h2 id="lab-projects" className="text-xl font-semibold text-ink">
            Projects
          </h2>
          <ul className="mt-6 divide-y divide-outline border-y border-outline">
            {projects.map((p) => (
              <li key={p.slug} className="py-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-medium">
                    <Link
                      href={`/projects/${p.slug}`}
                      className="hover:text-primary"
                    >
                      {p.title}
                    </Link>
                  </h3>
                  <span className="shrink-0 rounded-full bg-tile px-3 py-1 text-xs capitalize">
                    {p.status}
                  </span>
                </div>
                {p.summary && (
                  <p className="mt-2 max-w-prose text-ink-muted">{p.summary}</p>
                )}
                {p.stack.length > 0 && (
                  <p className="mt-3 text-sm text-ink-muted">
                    {p.stack.join(", ")}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16" aria-labelledby="recent-logs">
          <h2 id="recent-logs" className="text-xl font-semibold text-ink">
            Recent logs
          </h2>

          {recentLogs.length > 0 ? (
            <ol className="mt-6 space-y-8 border-l border-outline pl-6">
              {recentLogs.map((log) => (
                <LogEntryItem key={log.id} log={log} project={log.project} />
              ))}
            </ol>
          ) : (
            <div className="shade mt-6 rounded-[28px] bg-panel p-6 shadow-[0_8px_30px_-12px_rgba(27,30,36,0.25)]">
              <p className="max-w-prose text-ink-muted">
                No lab logs published yet. As soon as I start posting progress
                entries from my phone, the latest notes, screenshots, diagrams,
                and metrics will show up here.
              </p>
            </div>
          )}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
