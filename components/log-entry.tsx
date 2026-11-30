import Link from "next/link";
import type { LogEntry, LogType } from "@/lib/logs";
import { renderMarkdown } from "@/lib/markdown";
import { MermaidDiagram } from "@/components/mermaid-diagram";

const dateFmt = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

const typeLabels: Record<LogType, string> = {
  note: "Note",
  image: "Screenshot",
  diagram: "Diagram",
  metric: "Metric",
  milestone: "Milestone",
};

type Props = {
  log: LogEntry;
  project?: { slug: string; title: string } | null;
};

export async function LogEntryItem({ log, project }: Props) {
  const metricEntries = log.metrics_json
    ? Object.entries(log.metrics_json)
    : [];
  const bodyHtml = log.body_md ? await renderMarkdown(log.body_md) : null;

  return (
    <li className="relative">
      <span
        aria-hidden
        className="absolute -left-[31px] top-1.5 size-2.5 rounded-full bg-primary ring-4 ring-surface"
      />
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <time dateTime={log.created_at} className="text-ink-muted">
          {dateFmt.format(new Date(log.created_at))}
        </time>
        <span className="rounded-full bg-tile px-2.5 py-0.5 text-xs font-medium">
          {typeLabels[log.type]}
        </span>
        {project && (
          <Link
            href={`/projects/${project.slug}`}
            className="text-sm font-medium text-primary hover:underline"
          >
            {project.title}
          </Link>
        )}
      </div>

      {bodyHtml && (
        <div
          className="prose-article mt-2 max-w-prose text-[0.95rem]"
          dangerouslySetInnerHTML={{ __html: bodyHtml }}
        />
      )}

      {log.image_url && (
        <div className="mt-3 overflow-hidden rounded-[20px] border border-outline bg-panel">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={log.image_url}
            alt={log.body_md ?? "Project progress screenshot"}
            loading="lazy"
            className="max-h-[480px] w-full object-contain"
          />
        </div>
      )}

      {log.mermaid && <MermaidDiagram chart={log.mermaid} />}

      {metricEntries.length > 0 && (
        <dl className="mt-3 flex flex-wrap gap-2">
          {metricEntries.map(([key, value]) => (
            <div
              key={key}
              className="flex items-baseline gap-1.5 rounded-full bg-panel px-3 py-1 text-sm ring-1 ring-outline"
            >
              <dt className="text-ink-muted">{key}</dt>
              <dd className="font-medium text-ink">{String(value)}</dd>
            </div>
          ))}
        </dl>
      )}
    </li>
  );
}
