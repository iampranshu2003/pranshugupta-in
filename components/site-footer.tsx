import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 text-sm text-ink-muted">
      © {site.copyrightYear} {site.name}
    </footer>
  );
}
