import { Hammer, BookOpen, Library, MapPin } from "lucide-react";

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
    <section
      aria-label="What I'm doing right now"
      className="shade rounded-[28px] bg-panel p-3 shadow-[0_8px_30px_-12px_rgba(27,30,36,0.25)] sm:p-4"
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {tiles.map(({ label, value, Icon }, idx) => {
          const spanFull = tiles.length % 2 === 1 && idx === tiles.length - 1;
          return (
            <div
              key={label}
              className={`flex items-center gap-3 rounded-[20px] bg-tile px-4 py-3 ${
                spanFull ? "sm:col-span-2" : ""
              }`}
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-on-primary">
                <Icon size={18} aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="text-xs text-ink-muted">{label}</p>
                <p className="truncate font-medium">{value}</p>
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-3 px-2 text-xs text-ink-muted">
        Updated {dateFmt.format(new Date(now.updated_at))} from my phone
      </p>
      <div
        aria-hidden
        className="mx-auto mt-2 h-1 w-10 rounded-full bg-outline"
      />
    </section>
  );
}
