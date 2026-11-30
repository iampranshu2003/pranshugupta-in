import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProject, getProjects } from "@/lib/projects";
import { getLogsForProject } from "@/lib/logs";
import { getRecentCommits } from "@/lib/github";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { LogEntryItem } from "@/components/log-entry";
import { MetricChart } from "@/components/metric-chart";

const commitDateFmt = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) {
    return { title: "Project not found — Pranshu Gupta" };
  }
  return {
    title: `${project.title} — Pranshu Gupta`,
    description:
      project.summary ?? `Progress log and notes for ${project.title}.`,
  };
}

async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    notFound();
  }

  const [logs, commits] = await Promise.all([
    getLogsForProject(project.id),
    project.github_repo ? getRecentCommits(project.github_repo, 5) : [],
  ]);
  const repoUrl = project.github_repo
    ? `https://github.com/${project.github_repo}`
    : null;

  return (
    <main className="mt-12">
      <Link
        href="/lab"
        className="text-sm text-ink-muted hover:text-ink"
      >
        Back to Lab
      </Link>

      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          {project.title}
        </h1>
        <span className="shrink-0 rounded-full bg-tile px-3 py-1 text-xs font-medium capitalize">
          {project.status}
        </span>
      </div>

      {project.summary && (
        <p className="mt-5 max-w-prose text-lg leading-relaxed text-ink-muted">
          {project.summary}
        </p>
      )}

      {project.stack.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full bg-tile px-3 py-1 text-xs font-medium"
            >
              {tech}
            </li>
          ))}
        </ul>
      )}

      {repoUrl && (
        <div className="mt-6">
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full border border-outline px-5 py-2.5 text-sm font-medium hover:bg-panel"
          >
            View on GitHub
          </a>
        </div>
      )}

      <MetricChart logs={logs} />

      <section className="mt-16" aria-labelledby="progress-log">
        <h2 id="progress-log" className="text-xl font-semibold text-ink">
          Progress log
        </h2>

        {logs.length > 0 ? (
          <ol className="mt-6 space-y-8 border-l border-outline pl-6">
            {logs.map((log) => (
              <LogEntryItem key={log.id} log={log} />
            ))}
          </ol>
        ) : (
          <div className="mt-6 rounded-[28px] bg-panel p-6 shadow-[0_8px_30px_-12px_rgba(27,30,36,0.25)]">
            <p className="max-w-prose text-ink-muted">
              No progress logs posted for {project.title} yet. Daily notes,
              screenshots, diagrams, and metrics will appear here as I build.
            </p>
          </div>
        )}
      </section>
      {commits.length > 0 && (
        <section className="mt-16" aria-labelledby="recent-commits">
          <h2 id="recent-commits" className="text-xl font-semibold text-ink">
            Recent commits
          </h2>
          <ul className="mt-6 divide-y divide-outline border-y border-outline">
            {commits.map((c) => (
              <li
                key={c.sha}
                className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
              >
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-0 flex-1 font-medium hover:text-primary"
                >
                  {c.message}
                </a>
                <div className="flex shrink-0 items-center gap-3 text-sm text-ink-muted">
                  {c.date && (
                    <time dateTime={c.date}>
                      {commitDateFmt.format(new Date(c.date))}
                    </time>
                  )}
                  <span className="rounded-full bg-tile px-2.5 py-0.5 text-xs font-medium text-ink">
                    {c.shortSha}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}

export default function ProjectPage(props: Props) {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-6 sm:pt-10">
      <SiteHeader />

      <Suspense
        fallback={
          <main className="mt-16 text-ink-muted">Loading project…</main>
        }
      >
        <ProjectDetail params={props.params} />
      </Suspense>

      <SiteFooter />
    </div>
  );
}
