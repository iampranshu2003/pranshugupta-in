import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 flex flex-wrap items-center justify-between gap-3 border-t border-outline pt-6 text-xs text-ink-muted">
      <span>
        © {site.copyrightYear} {site.name}
      </span>
      <div className="flex items-center gap-4">
        <a href="/rss.xml" className="hover:text-ink">
          RSS
        </a>
        <span className="hidden font-mono sm:inline">⌘K</span>
      </div>
    </footer>
  );
}
