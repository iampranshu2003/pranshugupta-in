import type { Metadata } from "next";
import { Printer, ShieldCheck, LayoutGrid, Gamepad2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContactLinks } from "@/components/contact-links";
import { Reveal, SpotlightCard } from "@/components/motion-primitives";

export const metadata: Metadata = {
  title: "About — Pranshu Gupta",
  description:
    "Android & system-app developer (Kotlin, Jetpack Compose, KMP). SDE 1 at Primebook, building PrimeOS system apps. Based in Delhi.",
};

const currentWork = [
  {
    Icon: Printer,
    title: "Printing",
    desc: "Rebuilding PrimePrint and the built-in print service — USB, Bluetooth and LAN thermal printers, plus print-to-PDF.",
  },
  {
    Icon: ShieldCheck,
    title: "Platform security",
    desc: "Sideload scanning that warns before risky installs, and real-time protection for the OS.",
  },
  {
    Icon: LayoutGrid,
    title: "System UI",
    desc: "Migrating Quick Settings to Jetpack Compose on Android 16, plus the Task Manager.",
  },
  {
    Icon: Gamepad2,
    title: "Input & accessibility",
    desc: "Game key-mapping and accessibility tooling that adapt across screen sizes.",
  },
];

const experience = [
  {
    role: "SDE 1",
    org: "Primebook",
    period: "May 2026 – Present",
    note: "Building system apps for PrimeOS — printing, security, and system UI — in Kotlin and Jetpack Compose.",
  },
  {
    role: "Android Developer Intern",
    org: "Neso Academy",
    period: "Jan 2026 – Jun 2026",
    note: "Cross-platform education app in KMP + Compose Multiplatform (Android & iOS): Flow-based repositories, OTP/social auth, DRM video. 100k+ active users.",
  },
  {
    role: "Android Developer Intern",
    org: "Epilepto Systems",
    period: "Feb 2025 – Jan 2026",
    note: "Re-architected DhyanApp in Jetpack Compose with Firebase and a live audio/video streaming feature. 5,000+ downloads, 4.8★.",
  },
];

const skillGroups = [
  { label: "Languages", items: ["Kotlin", "Swift", "Java", "Python", "SQL"] },
  {
    label: "Mobile",
    items: [
      "Jetpack Compose",
      "Compose Multiplatform (KMP)",
      "Android SDK",
      "iOS / UIKit",
    ],
  },
  {
    label: "Libraries & backend",
    items: [
      "Ktor",
      "Koin",
      "Dagger Hilt",
      "Coroutines & Flow",
      "Retrofit",
      "Room",
      "Firebase",
      "GCP",
    ],
  },
  {
    label: "Architecture",
    items: [
      "MVVM",
      "MVI",
      "Clean Architecture",
      "Dependency Injection",
      "CI/CD",
      "Unit / UI Testing",
    ],
  },
];

const education = [
  {
    school: "KIET Group of Institutions",
    detail: "B.Tech, Computer Science & Information Technology",
    period: "2022 – 2026",
  },
];

const beyondWork = [
  "Vice President, Technocrats Technical Club, KIET (2023 – 2025) — led a 250-member club, organizing hackathons and workshops.",
  "1st place, IEEE Hackathon Jaipur (2023) — among 1,000+ participants, for a real-time computer-vision road-safety app.",
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-20 pt-2">
      <SiteHeader />

      <main className="mt-12 sm:mt-16">
        <Reveal delay={0.02}>
          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
            About
          </h1>

          <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted">
            <p>
              I&apos;m Pranshu — an Android &amp; system-app developer,
              currently SDE 1 at Primebook in Delhi, where I build system apps
              for <span className="text-ink">PrimeOS</span>, Primebook&apos;s
              Android-based OS.
            </p>
            <p>
              I&apos;ve spent 3+ years in production Kotlin — from consumer apps
              in native Android and Compose Multiplatform across Android and
              iOS, to the system layer I work on now.
            </p>
            <p>
              On the side I&apos;m going deeper on system design and teaching
              myself machine learning by shipping it inside my own apps. This
              site is half portfolio, half public lab notebook — updated
              straight from an Android app I built alongside it.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <section className="mt-14" aria-labelledby="now">
            <div className="flex items-baseline justify-between gap-3">
              <h2
                id="now"
                className="text-sm font-medium tracking-tight text-ink-muted"
              >
                Now at Primebook
              </h2>
              <span className="font-mono text-xs text-ink-muted">PrimeOS</span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {currentWork.map(({ Icon, title, desc }) => (
                <SpotlightCard key={title} className="p-4">
                  <div className="flex gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-outline bg-tile text-ink-muted">
                      <Icon size={15} aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink">{title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                        {desc}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal delay={0.14}>
          <section className="mt-14">
            <h2 className="text-sm font-medium tracking-tight text-ink-muted">
              Experience
            </h2>
            <ol className="mt-5 space-y-7 border-l border-outline pl-5">
              {experience.map((job) => (
                <li key={`${job.org}-${job.role}`} className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-[25px] top-1.5 size-2 rounded-full bg-primary ring-4 ring-surface"
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <h3 className="text-sm font-medium text-ink">
                      {job.role}{" "}
                      <span className="text-ink-muted">· {job.org}</span>
                    </h3>
                    <span className="font-mono text-xs tabular-nums text-ink-muted">
                      {job.period}
                    </span>
                  </div>
                  <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-ink-muted">
                    {job.note}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </Reveal>

        <Reveal delay={0.18}>
          <section className="mt-14">
            <h2 className="text-sm font-medium tracking-tight text-ink-muted">
              Stack
            </h2>
            <div className="mt-5 space-y-4">
              {skillGroups.map((group) => (
                <div
                  key={group.label}
                  className="grid gap-2 sm:grid-cols-[136px_1fr] sm:gap-4"
                >
                  <p className="text-xs font-medium text-ink-muted sm:pt-1">
                    {group.label}
                  </p>
                  <ul className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-outline bg-panel px-2.5 py-1 font-mono text-xs text-ink"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal delay={0.22}>
          <section className="mt-14">
            <h2 className="text-sm font-medium tracking-tight text-ink-muted">
              Education
            </h2>
            <ul className="mt-4 space-y-4">
              {education.map((e) => (
                <li key={e.school}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <h3 className="text-sm font-medium text-ink">{e.school}</h3>
                    <span className="font-mono text-xs tabular-nums text-ink-muted">
                      {e.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-ink-muted">{e.detail}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-14">
            <h2 className="text-sm font-medium tracking-tight text-ink-muted">
              Beyond work
            </h2>
            <ul className="mt-4 space-y-2.5">
              {beyondWork.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-relaxed text-ink-muted before:mt-2 before:size-1.5 before:shrink-0 before:rounded-full before:bg-outline-strong before:content-['']"
                >
                  <span className="max-w-prose">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-14">
            <h2 className="text-sm font-medium tracking-tight text-ink-muted">
              Get in touch
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Easiest way to reach me is email, or find me on GitHub, LinkedIn,
              and Medium.
            </p>
            <ContactLinks />
          </section>
        </Reveal>
      </main>

      <SiteFooter />
    </div>
  );
}
