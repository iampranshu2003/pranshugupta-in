import type { Metadata } from "next";
import { Printer, ShieldCheck, LayoutGrid, Gamepad2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContactLinks } from "@/components/contact-links";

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
    label: "Architecture & practices",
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
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-6 sm:pt-10">
      <SiteHeader />

      <main className="mt-16">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          About
        </h1>

        <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink-muted">
          <p>
            I&apos;m Pranshu — an Android &amp; system-app developer, currently SDE
            1 at Primebook in Delhi, where I build system apps for{" "}
            <span className="text-ink">PrimeOS</span>, Primebook&apos;s
            Android-based OS.
          </p>
          <p>
            I&apos;ve spent 3+ years in production Kotlin — from consumer apps in
            native Android and Compose Multiplatform across Android and iOS, to the
            system layer I work on now.
          </p>
          <p>
            On the side I&apos;m going deeper on system design and teaching myself
            machine learning by shipping it inside my own apps. This site is half
            portfolio, half public lab notebook — updated straight from an Android
            app I&apos;m building alongside it.
          </p>
        </div>

        {/* Current work — the focal panel of the page */}
        <section className="mt-14" aria-labelledby="now">
          <div className="flex items-baseline justify-between gap-3">
            <h2 id="now" className="text-xl font-semibold text-ink">
              Now at Primebook
            </h2>
            <span className="text-sm text-ink-muted">System apps for PrimeOS</span>
          </div>
          <div className="mt-5 rounded-[28px] bg-panel p-3 shadow-[0_8px_30px_-12px_rgba(27,30,36,0.25)] sm:p-4">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {currentWork.map(({ Icon, title, desc }) => (
                <div
                  key={title}
                  className="flex gap-3 rounded-[20px] bg-tile px-4 py-3"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-on-primary">
                    <Icon size={18} aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium">{title}</p>
                    <p className="mt-0.5 text-sm text-ink-muted">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience — quiet timeline */}
        <section className="mt-14">
          <h2 className="text-xl font-semibold text-ink">Experience</h2>
          <ol className="mt-6 space-y-8 border-l border-outline pl-6">
            {experience.map((job) => (
              <li key={`${job.org}-${job.role}`} className="relative">
                <span
                  aria-hidden
                  className="absolute -left-[31px] top-1.5 size-2.5 rounded-full bg-primary ring-4 ring-surface"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h3 className="font-medium text-ink">{job.role}</h3>
                  <span className="text-sm text-ink-muted">{job.period}</span>
                </div>
                <p className="text-sm font-medium text-primary">{job.org}</p>
                <p className="mt-1.5 max-w-prose text-ink-muted">{job.note}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Skills — grouped chips */}
        <section className="mt-14">
          <h2 className="text-xl font-semibold text-ink">What I work with</h2>
          <div className="mt-6 space-y-5">
            {skillGroups.map((group) => (
              <div
                key={group.label}
                className="grid gap-2 sm:grid-cols-[140px_1fr] sm:gap-4"
              >
                <p className="text-sm font-medium text-ink-muted sm:pt-1.5">
                  {group.label}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-tile px-3 py-1.5 text-sm font-medium"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mt-14">
          <h2 className="text-xl font-semibold text-ink">Education</h2>
          <ul className="mt-6 space-y-5">
            {education.map((e) => (
              <li key={e.school}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h3 className="font-medium text-ink">{e.school}</h3>
                  <span className="text-sm text-ink-muted">{e.period}</span>
                </div>
                <p className="mt-1 text-ink-muted">{e.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Beyond work */}
        <section className="mt-14">
          <h2 className="text-xl font-semibold text-ink">Beyond work</h2>
          <ul className="mt-5 space-y-3">
            {beyondWork.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-ink-muted before:mt-2.5 before:size-1.5 before:shrink-0 before:rounded-full before:bg-primary before:content-['']"
              >
                <span className="max-w-prose">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Contact */}
        <section className="mt-14">
          <h2 className="text-xl font-semibold text-ink">Get in touch</h2>
          <p className="mt-3 text-ink-muted">
            Easiest way to reach me is email, or find me on GitHub, LinkedIn, and
            my blog.
          </p>
          <ContactLinks />
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
