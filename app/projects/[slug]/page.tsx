import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProject, getProjects } from "@/lib/projects";
import { getLogsForProject } from "@/lib/logs";
import { getRecentCommits } from "@/lib/github";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { LogEntryItem } from "@/components/log-entry";
import { MetricChart } from "@/components/metric-chart";
import { Reveal, SpotlightCard } from "@/components/motion-primitives";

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
    <main className="mt-10 sm:mt-14">
      <Reveal delay={0.02}>
        <Link
          href="/lab"
          className="inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-ink"
        >
          <ArrowLeft size={14} aria-hidden />
          <span>Back to Lab</span>
        </Link>

        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-4">
          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
            {project.title}
          </h1>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-outline bg-tile px-3 py-1 text-xs capitalize text-ink-muted">
            <span
              aria-hidden
              className={`size-1.5 rounded-full ${
                project.status === "building" ? "bg-live" : "bg-ink-muted"
              }`}
            />
            {project.status}
          </span>
        </div>

        {project.summary && (
          <p className="mt-4 max-w-prose text-base leading-relaxed text-ink-muted">
            {project.summary}
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-outline bg-tile px-2.5 py-1 font-mono text-[11px] text-ink-muted"
            >
              {tech}
            </span>
          ))}
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable group inline-flex items-center gap-1 rounded-full border border-outline bg-panel px-3.5 py-1 text-xs font-medium text-ink hover:border-outline-strong"
            >
              <span>GitHub</span>
              <ArrowUpRight
                size={13}
                aria-hidden
                className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          )}
        </div>
      </Reveal>

      <MetricChart logs={logs} />

      <Reveal delay={0.1}>
        <section className="mt-14" aria-labelledby="progress-log">
          <h2
            id="progress-log"
            className="text-sm font-medium tracking-tight text-ink-muted"
          >
            Progress log
          </h2>

          {logs.length > 0 ? (
            <ol className="mt-6 space-y-8 border-l border-outline pl-6">
              {logs.map((log) => (
                <LogEntryItem key={log.id} log={log} />
              ))}
            </ol>
          ) : (
            <SpotlightCard className="mt-4 p-5">
              <p className="max-w-prose text-sm leading-relaxed text-ink-muted">
                No progress logs posted for {project.title} yet. Daily notes,
                screenshots, diagrams, and metrics will appear here as I build.
              </p>
            </SpotlightCard>
          )}
        </section>
      </Reveal>

      {commits.length > 0 && (
        <Reveal delay={0.16}>
          <section className="mt-14" aria-labelledby="recent-commits">
            <h2
              id="recent-commits"
              className="text-sm font-medium tracking-tight text-ink-muted"
            >
              Recent commits
            </h2>
            <ul className="mt-4 divide-y divide-outline border-y border-outline">
              {commits.map((c) => (
                <li
                  key={c.sha}
                  className="flex flex-col gap-1.5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-w-0 flex-1 text-sm font-medium text-ink hover:underline"
                  >
                    {c.message}
                  </a>
                  <div className="flex shrink-0 items-center gap-3 text-xs text-ink-muted">
                    {c.date && (
                      <time
                        dateTime={c.date}
                        className="font-mono tabular-nums"
                      >
                        {commitDateFmt.format(new Date(c.date))}
                      </time>
                    )}
                    <span className="rounded-md border border-outline bg-tile px-2 py-0.5 font-mono text-[11px] text-ink">
                      {c.shortSha}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      )}
    </main>
  );
}

export default function ProjectPage(props: Props) {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-20 pt-2">
      <SiteHeader />

      <Suspense
        fallback={
          <main className="mt-16 text-sm text-ink-muted">Loading project…</main>
        }
      >
        <ProjectDetail params={props.params} />
      </Suspense>

      <SiteFooter />
    </div>
  );
}
