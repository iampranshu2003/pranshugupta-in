import { Hammer, BookOpen, Library, MapPin } from "lucide-react";
import { SpotlightCard } from "@/components/motion-primitives";

type Now = {
  building: string | null;
  studying: string | null;
  reading: string | null;
  location_city: string | null;
  updated_at: string;
};

const dateFmt = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  timeZone: "Asia/Kolkata",
});

export function QuickSettings({ now }: { now: Now }) {
  const tiles = [
    { label: "Building", value: now.building, Icon: Hammer },
    { label: "Studying", value: now.studying, Icon: BookOpen },
    { label: "Reading", value: now.reading, Icon: Library },
    { label: "Based in", value: now.location_city, Icon: MapPin },
  ].filter((t) => t.value);

  return (
    <section aria-label="What I'm doing right now">
      <SpotlightCard className="p-4 sm:p-5">
        <div className="mb-3.5 flex items-center justify-between gap-3 px-0.5">
          <div className="flex items-center gap-2 text-xs font-medium text-ink">
            <span className="relative flex size-2">
              <span className="live-ping absolute inline-flex h-full w-full rounded-full bg-live" />
              <span className="relative inline-flex size-2 rounded-full bg-live" />
            </span>
            <span>Live from phone</span>
          </div>
          <span className="font-mono text-xs tabular-nums text-ink-muted">
            Updated {dateFmt.format(new Date(now.updated_at))}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {tiles.map(({ label, value, Icon }, idx) => {
            const spanFull =
              tiles.length % 2 === 1 && idx === tiles.length - 1;
            return (
              <div
                key={label}
                className={`flex items-center gap-3 rounded-xl border border-outline bg-tile px-3.5 py-3 ${
                  spanFull ? "sm:col-span-2" : ""
                }`}
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-outline bg-panel text-ink-muted">
                  <Icon size={15} aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] text-ink-muted">{label}</p>
                  <p className="truncate text-sm font-medium text-ink">
                    {value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </SpotlightCard>
    </section>
  );
}
