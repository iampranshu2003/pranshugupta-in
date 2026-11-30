"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { LogEntry } from "@/lib/logs";

const X_AXIS_KEYS = new Set(["epoch", "step", "iteration", "iter"]);

const SERIES_COLORS = [
  "var(--primary)",
  "#16a34a",
  "#ea580c",
  "#9333ea",
  "#0891b2",
];

const shortDateFmt = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  timeZone: "Asia/Kolkata",
});

type Props = {
  logs: LogEntry[];
};

export function MetricChart({ logs }: Props) {
  const metricLogs = logs
    .filter((l) => l.metrics_json && Object.keys(l.metrics_json).length > 0)
    .slice()
    .reverse();

  if (metricLogs.length < 2) return null;

  // Detect an explicit x-axis key (epoch / step) if present, else fall back to date.
  const allKeys = new Set<string>();
  for (const log of metricLogs) {
    for (const [k, v] of Object.entries(log.metrics_json ?? {})) {
      if (typeof v === "number") allKeys.add(k);
    }
  }

  const xKey =
    Array.from(allKeys).find((k) => X_AXIS_KEYS.has(k.toLowerCase())) ?? null;
  const seriesKeys = Array.from(allKeys).filter((k) => k !== xKey);

  if (seriesKeys.length === 0) return null;

  const data = metricLogs.map((log) => {
    const point: Record<string, string | number> = {
      label: xKey
        ? `${xKey} ${log.metrics_json?.[xKey] ?? ""}`
        : shortDateFmt.format(new Date(log.created_at)),
    };
    for (const key of seriesKeys) {
      const value = log.metrics_json?.[key];
      if (typeof value === "number") point[key] = value;
    }
    return point;
  });

  return (
    <section className="mt-14" aria-labelledby="training-metrics">
      <h2 id="training-metrics" className="text-xl font-semibold text-ink">
        Metrics
      </h2>
      <div className="mt-5 rounded-[28px] bg-panel p-4 shadow-[0_8px_30px_-12px_rgba(27,30,36,0.25)] sm:p-6">
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{ top: 8, right: 12, bottom: 4, left: -12 }}
            >
              <CartesianGrid
                stroke="var(--outline)"
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis
                dataKey="label"
                tick={{ fill: "var(--ink-muted)", fontSize: 12 }}
                axisLine={{ stroke: "var(--outline)" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "var(--ink-muted)", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--panel)",
                  borderColor: "var(--outline)",
                  borderRadius: "14px",
                  color: "var(--ink)",
                  fontSize: "13px",
                }}
              />
              <Legend wrapperStyle={{ fontSize: "13px" }} />
              {seriesKeys.map((key, idx) => (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={SERIES_COLORS[idx % SERIES_COLORS.length]}
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
