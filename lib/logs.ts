import { cacheLife, cacheTag } from "next/cache";
import { supabase } from "@/lib/supabase";

export type LogType = "note" | "image" | "diagram" | "metric" | "milestone";

export type LogEntry = {
  id: string;
  project_id: string;
  type: LogType;
  body_md: string | null;
  image_url: string | null;
  mermaid: string | null;
  metrics_json: Record<string, string | number | boolean> | null;
  created_at: string;
};

export type LogWithProject = LogEntry & {
  project: {
    slug: string;
    title: string;
  } | null;
};

const COLUMNS =
  "id, project_id, type, body_md, image_url, mermaid, metrics_json, created_at";

// Reads published logs for a single project, newest first.
// Cache tag `"logs"` matches TABLE_TAGS / TAG_PROFILES in app/api/revalidate/route.ts.
export async function getLogsForProject(
  projectId: string,
): Promise<LogEntry[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("logs");

  const { data, error } = await supabase
    .from("logs")
    .select(COLUMNS)
    .eq("project_id", projectId)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []) as LogEntry[];
}

// Reads recent published logs across all published projects, newest first.
export async function getRecentLogs(limit = 15): Promise<LogWithProject[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("logs");

  const { data, error } = await supabase
    .from("logs")
    .select(`${COLUMNS}, project:projects(slug, title)`)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw new Error(error.message);

  type RawRow = LogEntry & {
    project:
      | { slug: string; title: string }
      | { slug: string; title: string }[]
      | null;
  };

  return ((data ?? []) as RawRow[])
    .map((row) => ({
      ...row,
      project: Array.isArray(row.project)
        ? (row.project[0] ?? null)
        : row.project,
    }))
    .filter((row) => row.project !== null);
}

const istDayFmt = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

// Returns a map of YYYY-MM-DD (IST) -> published log count for the activity heatmap.
export async function getLogActivityCounts(): Promise<Record<string, number>> {
  "use cache";
  cacheLife("hours");
  cacheTag("logs");

  const { data, error } = await supabase
    .from("logs")
    .select("created_at")
    .order("created_at", { ascending: false })
    .limit(500);

  if (error) throw new Error(error.message);

  const counts: Record<string, number> = {};
  for (const row of data ?? []) {
    const day = istDayFmt.format(new Date(row.created_at));
    counts[day] = (counts[day] ?? 0) + 1;
  }
  return counts;
}
