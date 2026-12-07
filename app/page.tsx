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
import { VideoResumeCard } from "@/components/video-resume-card";
import { PhonePreview } from "@/components/phone-preview";
import { OffTheClock } from "@/components/off-the-clock";
import { Reveal, SpotlightCard } from "@/components/motion-primitives";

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

  const latestWriting = allWriting.slice(0, 3);

  return (
    <div id="top" className="mx-auto max-w-4xl px-5 pb-12 pt-2">
      <SiteHeader />

      <main className="space-y-20 sm:space-y-24">
        {/* 1. HERO */}
        <Reveal delay={0.02} className="pt-8 sm:pt-14">
          <div className="flex flex-col-reverse gap-7 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
            <div className="min-w-0 flex-1">
              <p className="font-hand text-2xl leading-none text-brand">
                Hi, I&apos;m Pranshu — SDE 1 at Primebook
              </p>
              <Link
                href="/now"
                className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-outline bg-panel px-3 py-1 text-xs text-ink-muted hover:border-outline-strong hover:text-ink"
              >
                <span className="relative flex size-1.5">
                  <span className="live-ping absolute inline-flex h-full w-full rounded-full bg-live" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-live" />
                </span>
                <span>
                  {now.location_city
                    ? `Based in ${now.location_city}`
                    : "New Delhi"}
                  {now.building ? ` · Building ${now.building}` : ""}
                </span>
              </Link>

              <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-ink sm:text-[3.25rem]">
                I build Android apps,{" "}
                <span className="text-ink-soft">
                  system UI &amp; on-device ML.
                </span>
              </h1>
            </div>

            {/* Prominent studio portrait — 112px mobile / 176px desktop */}
            <div className="grid size-28 shrink-0 place-items-center overflow-hidden rounded-[26px] border border-outline-strong bg-panel font-display text-2xl font-bold text-ink shadow-[0_14px_34px_-14px_rgba(20,20,20,0.28)] sm:size-44 sm:rounded-[32px]">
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

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            3+ years in production Kotlin — shipping PrimeOS system apps by day,
            building cross-platform KMP &amp; ML side projects by night, and
            updating this site straight from my own Android app.
          </p>

          <ContactLinks />
        </Reveal>

        {/* 2. LIVE NOW STATUS */}
        <Reveal delay={0.07}>
          <QuickSettings now={now} />
        </Reveal>

        {/* 3. VIDEO RESUME + PDF RESUME */}
        <Reveal delay={0.1}>
          <section aria-labelledby="intro-video">
            <div className="mb-5 flex items-baseline justify-between gap-4">
              <h2
                id="intro-video"
                className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl"
              >
                Quick intro.{" "}
                <span className="text-ink-soft">Video &amp; resume.</span>
              </h2>
            </div>
            <VideoResumeCard />
          </section>
        </Reveal>

        {/* 4. CURRENTLY BUILDING + ANDROID PROJECTS */}
        <Reveal delay={0.12}>
          <section aria-labelledby="projects">
            <div className="mb-5 flex items-baseline justify-between gap-4">
              <h2
                id="projects"
                className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl"
              >
                Things I&apos;m building.{" "}
                <span className="text-ink-soft">Apps &amp; lab.</span>
              </h2>
              <Link
                href="/lab"
                className="text-xs font-medium text-brand hover:underline"
              >
                Open full Lab
              </Link>
            </div>

            <PhonePreview />

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {projects.map((p) => (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className="pressable group block h-full"
                >
                  <SpotlightCard className="flex h-full flex-col justify-between p-5">
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="inline-flex items-center gap-1 font-display text-base font-semibold text-ink">
                          <span>{p.title}</span>
                          <ArrowUpRight
                            size={15}
                            aria-hidden
                            className="text-ink-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                          />
                        </h3>
                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-outline bg-panel-elevated px-2.5 py-0.5 text-[11px] capitalize text-ink-muted">
                          <span
                            aria-hidden
                            className={`size-1.5 rounded-full ${
                              p.status === "building"
                                ? "bg-live"
                                : "bg-ink-muted"
                            }`}
                          />
                          {p.status}
                        </span>
                      </div>
                      {p.summary && (
                        <p className="mt-2.5 text-xs leading-relaxed text-ink-muted">
                          {p.summary}
                        </p>
                      )}
                    </div>

                    {p.stack.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {p.stack.slice(0, 3).map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-outline bg-panel-elevated px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    )}
                  </SpotlightCard>
                </Link>
              ))}
            </div>
          </section>
        </Reveal>

        {/* 5. EXPERIENCE & PRIMEOS WORK */}
        <Reveal delay={0.14}>
          <section aria-labelledby="experience">
            <div className="mb-5 flex items-baseline justify-between gap-4">
              <h2
                id="experience"
                className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl"
              >
                Experience.{" "}
                <span className="text-ink-soft">Where I&apos;ve shipped.</span>
              </h2>
              <Link
                href="/about"
                className="text-xs font-medium text-brand hover:underline"
              >
                Full story
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {primeOsAreas.map(({ Icon, title, desc }) => (
                <SpotlightCard key={title} className="p-4">
                  <div className="flex gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-outline bg-panel-elevated text-ink">
                      <Icon size={16} aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-semibold text-ink">
                        {title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                        {desc}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>

            <ol className="mt-8 space-y-6 border-l border-outline pl-5">
              {experience.map((job) => (
                <li key={`${job.org}-${job.role}`} className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-[25px] top-1.5 size-2 rounded-full bg-brand ring-4 ring-surface"
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <h3 className="text-sm font-semibold text-ink">
                      {job.role}{" "}
                      <span className="font-normal text-ink-muted">
                        · {job.org}
                      </span>
                    </h3>
                    <span className="font-mono text-xs tabular-nums text-ink-muted">
                      {job.period}
                    </span>
                  </div>
                  <p className="mt-1 max-w-prose text-sm leading-relaxed text-ink-muted">
                    {job.note}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </Reveal>

        {/* 6. LATEST WRITING */}
        <Reveal delay={0.16}>
          <section aria-labelledby="writing">
            <div className="mb-4 flex items-baseline justify-between gap-4">
              <h2
                id="writing"
                className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl"
              >
                Writing.{" "}
                <span className="text-ink-soft">Tech notes I write.</span>
              </h2>
              <Link
                href="/writing"
                className="text-xs font-medium text-brand hover:underline"
              >
                All {allWriting.length} posts
              </Link>
            </div>

            <ul className="divide-y divide-outline border-y border-outline">
              {latestWriting.map((a) => {
                const inner = (
                  <div className="group -mx-3 rounded-xl px-3 py-4 transition-colors hover:bg-panel">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <h3 className="inline-flex items-center gap-1.5 text-sm font-medium text-ink sm:text-base">
                        <span>{a.title}</span>
                        {a.kind === "medium" && (
                          <ArrowUpRight
                            size={14}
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
                      <p className="mt-1 max-w-prose text-xs leading-relaxed text-ink-muted sm:text-sm">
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

        {/* 7. OFF THE CLOCK / TABLE TENNIS & HOBBIES */}
        <Reveal delay={0.18}>
          <OffTheClock />
        </Reveal>
      </main>

      <SiteFooter />
    </div>
  );
}
