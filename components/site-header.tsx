"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="flex items-center justify-between">
      <Link href="/" className="font-semibold">
        {site.name}
      </Link>
      <nav className="flex gap-5 text-sm text-ink-muted">
        {site.nav.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={active ? "text-ink" : "hover:text-ink"}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
