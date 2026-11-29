import { getNowStatus } from "@/lib/now";
import { getProjects } from "@/lib/projects";
import { QuickSettings } from "@/components/quick-settings";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContactLinks } from "@/components/contact-links";

export default async function Home() {
  const [now, projects] = await Promise.all([getNowStatus(), getProjects()]);

  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-6 sm:pt-10">
      <SiteHeader />

      <div className="mt-8">
        <QuickSettings now={now} />
      </div>

      <section className="mt-16">
        <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
          Pranshu Gupta
        </h1>
        <p className="mt-5 max-w-xl text-lg text-ink-muted">
          Android &amp; system-app developer at Primebook. I build the system apps
          that ship with PrimeOS — printing, security, system UI — and I&apos;m
          teaching myself machine learning in my side projects.
        </p>
        <ContactLinks />
      </section>

      <section className="mt-20" aria-labelledby="projects">
        <h2 id="projects" className="text-xl font-semibold">
          Projects
        </h2>
        <ul className="mt-6 divide-y divide-outline border-y border-outline">
          {projects.map((p) => {
            const repoUrl = p.github_repo
              ? `https://github.com/${p.github_repo}`
              : null;
            return (
              <li key={p.slug} className="py-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-medium">
                    {repoUrl ? (
                      <a
                        href={repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-primary"
                      >
                        {p.title}
                      </a>
                    ) : (
                      p.title
                    )}
                  </h3>
                  <span className="shrink-0 rounded-full bg-tile px-3 py-1 text-xs capitalize">
                    {p.status}
                  </span>
                </div>
                {p.summary && (
                  <p className="mt-2 max-w-prose text-ink-muted">{p.summary}</p>
                )}
                {p.stack.length > 0 && (
                  <p className="mt-3 text-sm text-ink-muted">
                    {p.stack.join(", ")}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <SiteFooter />
    </div>
  );
}
