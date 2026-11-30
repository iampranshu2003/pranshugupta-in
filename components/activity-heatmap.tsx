"use client";

import { useMemo, useSyncExternalStore } from "react";
import { SpotlightCard } from "@/components/motion-primitives";

const emptySubscribe = () => () => {};

function useIsClient(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

type Cell = {
  date: string;
  label: string;
  count: number;
};

const WEEKS = 34;

const istIsoFmt = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const labelFmt = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

function cellColor(count: number): string {
  if (count === 0) return "bg-tile ring-1 ring-inset ring-outline";
  if (count === 1) return "bg-live/30";
  if (count === 2) return "bg-live/60";
  return "bg-live";
}

function buildWeeks(counts: Record<string, number>): Cell[][] {
  const now = new Date();
  const end = new Date(now);
  end.setDate(end.getDate() + (6 - end.getDay()));

  const totalDays = WEEKS * 7;
  const start = new Date(end);
  start.setDate(start.getDate() - (totalDays - 1));

  const weeks: Cell[][] = [];
  const cursor = new Date(start);

  for (let w = 0; w < WEEKS; w++) {
    const col: Cell[] = [];
    for (let d = 0; d < 7; d++) {
      const iso = istIsoFmt.format(cursor);
      col.push({
        date: iso,
        label: labelFmt.format(cursor),
        count: counts[iso] ?? 0,
      });
      cursor.setDate(cursor.getDate() + 1);
    }
    weeks.push(col);
  }
  return weeks;
}

type Props = {
  counts: Record<string, number>;
};

export function ActivityHeatmap({ counts }: Props) {
  const isClient = useIsClient();
  const weeks = useMemo(
    () => (isClient ? buildWeeks(counts) : null),
    [isClient, counts],
  );

  const totalLogs = Object.values(counts).reduce((sum, n) => sum + n, 0);

  return (
    <section className="mt-12" aria-labelledby="lab-activity">
      <div className="flex items-baseline justify-between gap-3">
        <h2
          id="lab-activity"
          className="text-sm font-medium tracking-tight text-ink-muted"
        >
          Activity
        </h2>
        <span className="font-mono text-xs tabular-nums text-ink-muted">
          {totalLogs === 1 ? "1 log" : `${totalLogs} logs`}
        </span>
      </div>

      <SpotlightCard className="mt-4 p-4 sm:p-5">
        {weeks ? (
          <div className="overflow-x-auto pb-1">
            <div className="inline-flex gap-1.5">
              {weeks.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-1.5">
                  {week.map((cell) => (
                    <div
                      key={cell.date}
                      title={`${cell.label}: ${cell.count} ${cell.count === 1 ? "log" : "logs"}`}
                      className={`size-3.5 rounded-[4px] ${cellColor(cell.count)}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="h-[134px]" aria-hidden />
        )}

        <div className="mt-3 flex items-center justify-end gap-1.5 text-[11px] text-ink-muted">
          <span>Less</span>
          <span className="size-3 rounded-[3px] bg-tile ring-1 ring-inset ring-outline" />
          <span className="size-3 rounded-[3px] bg-live/30" />
          <span className="size-3 rounded-[3px] bg-live/60" />
          <span className="size-3 rounded-[3px] bg-live" />
          <span>More</span>
        </div>
      </SpotlightCard>
    </section>
  );
}
