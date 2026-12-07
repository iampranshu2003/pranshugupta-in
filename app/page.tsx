import Link from "next/link";
import { ArrowUpRight, Printer, ShieldCheck, LayoutGrid, Gamepad2 } from "lucide-react";
import { getNowStatus } from "@/lib/now";
import { getProjects } from "@/lib/projects";
import { getAllWritingItems } from "@/lib/articles";
import { site } from "@/lib/site";
import { QuickSettings } from "@/components/quick-settings";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContactLinks } from "@/components/contact-links";
import { ProjectDeck } from "@/components/project-deck";
import { OffTheClock } from "@/components/off-the-clock";
import { MaskLine, Reveal, SpotlightCard } from "@/components/motion-primitives";

const primeOsAreas = [
  {
    Icon: Printer,
    title: "Printing",
    desc: "PrimePrint & built-in print service for USB, Bluetooth, LAN thermal printers, and PDF.",
  },
  {
    Icon: ShieldCheck,
    title: "Platform security",
    desc: "Sideload scanning that warns before risky installs and real-time OS protection.",
  },
  {
    Icon: LayoutGrid,
    title: "System UI",
    desc: "Migrating Quick Settings to Jetpack Compose on Android 16, plus Task Manager.",
  },
  {
    Icon: Gamepad2,
    title: "Input & accessibility",
    desc: "Game key-mapping and adaptive accessibility tooling across screen sizes.",
  },
];

const experience = [
  {
    role: "SDE 1",
    org: "Primebook",
    period: "May 2026 – Present",
    note: "Building system apps for PrimeOS — printing, security, and system UI — in Kotlin & Jetpack Compose.",
  },
  {
    role: "Android Developer Intern",
    org: "Neso Academy",
    period: "Jan 2026 – Jun 2026",
    note: "Cross-platform education app in KMP + Compose Multiplatform (Android & iOS). 100k+ active users.",
  },
  {
    role: "Android Developer Intern",
    org: "Epilepto Systems",
    period: "Feb 2025 – Jan 2026",
    note: "Re-architected DhyanApp in Jetpack Compose with Firebase & live audio/video streaming. 5k+ downloads, 4.8★.",
  },
];

const articleDateFmt = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export default async function Home() {
  const [now, projects, allWriting] = await Promise.all([
    getNowStatus(),
    getProjects(),
    getAllWritingItems(),
  ]);

  const latestWriting = allWriting.slice(0, 4);

  return (
    <div id="top" className="mx-auto max-w-6xl px-5 pb-12 pt-2 sm:px-8">
      <SiteHeader />

      <main className="space-y-24 sm:space-y-32">
        {/* 1. OVERSIZED EDITORIAL HERO */}
        <Reveal immediate delay={0.02} className="pt-10 sm:pt-16">
          <div className="flex flex-col-reverse gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-hand text-2xl leading-none text-brand sm:text-3xl">
                  Hi, I&apos;m Pranshu — SDE 1 at Primebook
                </p>
                <Link
                  href="/now"
                  className="inline-flex items-center gap-1.5 rounded-full border border-outline bg-panel px-3 py-1 font-mono text-[11px] text-ink-muted hover:border-outline-strong hover:text-ink"
                >
                  <span className="relative flex size-1.5">
                    <span className="live-ping absolute inline-flex h-full w-full rounded-full bg-live" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-live" />
                  </span>
                  <span>
                    {now.location_city
                      ? `Based in ${now.location_city}`
                      : "New Delhi"}
                  </span>
                </Link>
              </div>

              <h1 className="mt-6 font-display text-[clamp(2.8rem,7vw,5.75rem)] font-semibold leading-[0.94] tracking-[-0.055em] text-ink">
                <MaskLine delay={0.05}>I build Android apps,</MaskLine>
                <MaskLine delay={0.14} className="text-ink-soft">
                  system UI &amp; on-device ML.
                </MaskLine>
              </h1>
            </div>

            {/* Prominent genuine portrait — 128px mobile / 192px desktop */}
            <div className="grid size-32 shrink-0 place-items-center overflow-hidden rounded-[28px] border border-outline-strong bg-panel font-display text-2xl font-bold text-ink shadow-[0_18px_40px_-16px_rgba(20,20,20,0.3)] sm:size-40 lg:size-48 lg:rounded-[34px]">
              {site.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={site.avatarUrl}
                  alt={site.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                site.shortName
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-6 border-t border-outline pt-6 lg:flex-row lg:items-center">
            <p className="max-w-lg text-base leading-relaxed text-ink-muted sm:text-lg">
              3+ years in production Kotlin — shipping PrimeOS system apps by
              day, building cross-platform KMP &amp; ML side projects by night,
              and updating this site straight from my own Android app.
            </p>
            <ContactLinks className="mt-0 shrink-0" />
          </div>
        </Reveal>

        {/* 2. LIVE NOW STATUS */}
        <Reveal delay={0.07}>
          <QuickSettings now={now} />
        </Reveal>

        {/* 3. SELECTED WORK — STICKY-STACKING EDITORIAL DECK */}
        <Reveal delay={0.1}>
          <section aria-labelledby="projects">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2
                id="projects"
                className="font-display text-[clamp(2.4rem,5.2vw,4.5rem)] font-semibold leading-[0.92] tracking-[-0.05em] text-ink"
              >
                Selected work
                <sup className="ml-1.5 font-mono text-[0.3em] font-medium text-ink-muted">
                  (04)
                </sup>
              </h2>
              <div className="flex flex-col items-start gap-2 sm:items-end">
                <p className="max-w-xs text-sm text-ink-muted sm:text-right">
                  Android apps, KMP tools, and live lab experiments — built end
                  to end.
                </p>
                <Link
                  href="/lab"
                  className="inline-flex items-center gap-1 font-mono text-xs font-medium text-brand hover:underline"
                >
                  <span>Open full Lab</span>
                  <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>

            <ProjectDeck projects={projects} />
          </section>
        </Reveal>

        {/* 4. EXPERIENCE & PRIMEOS SYSTEM APPS */}
        <Reveal delay={0.12}>
          <section aria-labelledby="experience">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2
                id="experience"
                className="font-display text-[clamp(2.4rem,5.2vw,4.5rem)] font-semibold leading-[0.92] tracking-[-0.05em] text-ink"
              >
                Experience
                <sup className="ml-1.5 font-mono text-[0.3em] font-medium text-ink-muted">
                  (03)
                </sup>
              </h2>
              <Link
                href="/about"
                className="inline-flex items-center gap-1 font-mono text-xs font-medium text-brand hover:underline"
              >
                <span>Full story &amp; skills</span>
                <ArrowUpRight size={13} />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {primeOsAreas.map(({ Icon, title, desc }) => (
                <SpotlightCard key={title} className="p-5">
                  <span className="grid size-10 place-items-center rounded-xl border border-outline bg-panel-elevated text-ink">
                    <Icon size={17} aria-hidden />
                  </span>
                  <p className="mt-4 font-display text-base font-semibold text-ink">
                    {title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    {desc}
                  </p>
                </SpotlightCard>
              ))}
            </div>

            <ol className="mt-10 divide-y divide-outline border-y border-outline">
              {experience.map((job, idx) => (
                <li
                  key={`${job.org}-${job.role}`}
                  className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-[90px_1fr_1.4fr] sm:items-baseline"
                >
                  <span className="font-mono text-xs text-ink-muted">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {job.role}
                    </h3>
                    <p className="mt-0.5 text-sm text-ink-muted">
                      {job.org} ·{" "}
                      <span className="font-mono text-xs">{job.period}</span>
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {job.note}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </Reveal>

        {/* 5. LATEST WRITING */}
        <Reveal delay={0.14}>
          <section aria-labelledby="writing">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2
                id="writing"
                className="font-display text-[clamp(2.4rem,5.2vw,4.5rem)] font-semibold leading-[0.92] tracking-[-0.05em] text-ink"
              >
                Writing
                <sup className="ml-1.5 font-mono text-[0.3em] font-medium text-ink-muted">
                  ({String(allWriting.length).padStart(2, "0")})
                </sup>
              </h2>
              <Link
                href="/writing"
                className="inline-flex items-center gap-1 font-mono text-xs font-medium text-brand hover:underline"
              >
                <span>All {allWriting.length} articles</span>
                <ArrowUpRight size={13} />
              </Link>
            </div>

            <ul className="divide-y divide-outline border-y border-outline">
              {latestWriting.map((a) => {
                const inner = (
                  <div className="group -mx-3 rounded-2xl px-3 py-5 transition-colors hover:bg-panel">
                    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <h3 className="inline-flex items-center gap-2 font-display text-lg font-semibold tracking-[-0.02em] text-ink sm:text-xl">
                        <span>{a.title}</span>
                        {a.kind === "medium" && (
                          <ArrowUpRight
                            size={16}
                            aria-hidden
                            className="shrink-0 text-ink-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                          />
                        )}
                      </h3>
                      <time
                        dateTime={a.date}
                        className="shrink-0 font-mono text-xs tabular-nums text-ink-muted"
                      >
                        {articleDateFmt.format(new Date(a.date))}
                      </time>
                    </div>
                    {a.excerpt && (
                      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-muted">
                        {a.excerpt}
                      </p>
                    )}
                  </div>
                );

                return (
                  <li key={a.id}>
                    {a.kind === "native" ? (
                      <Link href={a.href} className="block">
                        {inner}
                      </Link>
                    ) : (
                      <a
                        href={a.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                      >
                        {inner}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        </Reveal>

        {/* 6. OFF THE CLOCK / TABLE TENNIS & HOBBIES */}
        <Reveal delay={0.16}>
          <OffTheClock />
        </Reveal>
      </main>

      <SiteFooter />
    </div>
  );
}
