import { site } from "@/lib/site";

const secondary = [
  { href: site.github, label: "GitHub" },
  { href: site.linkedin, label: "LinkedIn" },
  { href: site.medium, label: "Blog" },
];

export function ContactLinks() {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <a
        href={`mailto:${site.email}`}
        className="rounded-full bg-primary px-5 py-2.5 font-medium text-on-primary"
      >
        Email me
      </a>
      {secondary.map((l) => (
        <a
          key={l.label}
          href={l.href}
          className="rounded-full border border-outline px-5 py-2.5 font-medium hover:bg-panel"
        >
          {l.label}
        </a>
      ))}
    </div>
  );
}
