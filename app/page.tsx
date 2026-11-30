import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getNowStatus } from "@/lib/now";
import { getProjects } from "@/lib/projects";
import { QuickSettings } from "@/components/quick-settings";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContactLinks } from "@/components/contact-links";
import { Reveal, SpotlightCard } from "@/components/motion-primitives";

export default async function Home() {
  const [now, projects] = await Promise.all([getNowStatus(), getProjects()]);

  return (
    <div className="mx-auto max-w-3xl px-5 pb-20 pt-2">
      <SiteHeader />

      <main>
        <Reveal delay={0.02} className="mt-12 sm:mt-16">
          <Link
            href="/now"
            className="pressable inline-flex items-center gap-2 rounded-full border border-outline bg-panel px-3 py-1 text-xs text-ink-muted hover:border-outline-strong hover:text-ink"
          >
            <span className="relative flex size-1.5">
              <span className="live-ping absolute inline-flex h-full w-full rounded-full bg-live" />
              <span className="relative inline-flex size-1.5 rounded-full bg-live" />
            </span>
            <span className="truncate">
              {now.location_city ? `Based in ${now.location_city}` : "Online"}
            </span>
          </Link>

          <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl">
            Pranshu Gupta
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Android &amp; system-app developer at{" "}
            <span className="text-ink">Primebook</span>. I build the system apps
            that ship with PrimeOS — printing, security, system UI — and
            I&apos;m teaching myself machine learning in my side projects.
          </p>
          <ContactLinks />
        </Reveal>

        <Reveal delay={0.09} className="mt-12">
          <QuickSettings now={now} />
        </Reveal>

        <Reveal delay={0.16} className="mt-16">
          <section aria-labelledby="projects">
            <div className="flex items-baseline justify-between gap-4">
              <h2
                id="projects"
                className="text-sm font-medium tracking-tight text-ink-muted"
              >
                Selected projects
              </h2>
              <Link
                href="/lab"
                className="text-xs text-ink-muted hover:text-ink"
              >
                Open Lab
              </Link>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3">
              {projects.map((p) => (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className="pressable group block"
                >
                  <SpotlightCard className="p-5">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="inline-flex items-center gap-1.5 text-base font-medium text-ink">
                        <span>{p.title}</span>
                        <ArrowUpRight
                          size={15}
                          aria-hidden
                          className="text-ink-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                        />
                      </h3>
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-outline bg-tile px-2.5 py-0.5 text-xs capitalize text-ink-muted">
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
                      <p className="mt-2 max-w-prose text-sm leading-relaxed text-ink-muted">
                        {p.summary}
                      </p>
                    )}

                    {p.stack.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {p.stack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-outline bg-tile px-2 py-0.5 font-mono text-[11px] text-ink-muted"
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
      </main>

      <SiteFooter />
    </div>
  );
}
