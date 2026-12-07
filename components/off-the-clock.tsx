import { Award, Dumbbell, MapPin, Mountain, Users } from "lucide-react";
import { SpotlightCard } from "@/components/motion-primitives";

const pillars = [
  {
    index: "01",
    Icon: Dumbbell,
    title: "Gym & Lifting",
    note: "Daily training — and the real reason I'm building Protein Tracker.",
  },
  {
    index: "02",
    Icon: Mountain,
    title: "Hiking & Travel",
    note: "Escaping to the mountains whenever I get a break from Delhi.",
  },
  {
    index: "03",
    Icon: MapPin,
    title: "Table Tennis",
    note: "Fast rallies to switch off after long system-UI debugging sessions.",
  },
];

const milestones = [
  {
    Icon: Award,
    title: "1st Place — IEEE Hackathon Jaipur",
    meta: "2023 · 1,000+ participants",
    desc: "Built a real-time computer-vision road-safety Android app under 24 hours.",
  },
  {
    Icon: Users,
    title: "Vice President — Technocrats Club, KIET",
    meta: "2023 – 2025 · 250+ members",
    desc: "Led a student developer community organizing hackathons and hands-on workshops.",
  },
];

export function OffTheClock() {
  return (
    <section aria-labelledby="off-the-clock">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <h2
          id="off-the-clock"
          className="font-display text-[clamp(2.4rem,5.2vw,4.5rem)] font-semibold leading-[0.92] tracking-[-0.05em] text-ink"
        >
          Off the clock
          <span className="text-ink-soft">.</span>
        </h2>
        <p className="max-w-xs text-sm text-ink-muted sm:text-right">
          Outside code — mountains, lifting, table tennis, and community.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.05fr_1fr]">
        {/* Real Himachal Mountain Photo Card */}
        <div className="group relative min-h-[320px] overflow-hidden rounded-[26px] border border-outline bg-panel">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/himachal.jpg"
            alt="Pranshu in Himachal Pradesh mountains"
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-mono text-[11px] backdrop-blur-md">
              <Mountain size={12} />
              <span>Himachal Pradesh · Oct 2026</span>
            </span>
            <p className="mt-2.5 font-display text-xl font-semibold tracking-tight">
              Clear air, mountain trails, and zero Slack notifications.
            </p>
          </div>
        </div>

        {/* Daily Life Pillars */}
        <div className="flex flex-col justify-between gap-3">
          {pillars.map(({ index, Icon, title, note }) => (
            <SpotlightCard key={title} className="flex-1 p-5">
              <div className="flex items-start gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-outline bg-panel-elevated text-ink">
                  <Icon size={17} aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-ink">
                      {title}
                    </h3>
                    <span className="font-mono text-[11px] text-ink-muted">
                      {index}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                    {note}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {/* Achievements Row */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {milestones.map(({ Icon, title, meta, desc }) => (
          <SpotlightCard key={title} className="p-5">
            <div className="flex items-start gap-3.5">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-outline bg-panel-elevated text-brand">
                <Icon size={16} aria-hidden />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-base font-semibold text-ink">
                  {title}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                  {meta}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {desc}
                </p>
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
