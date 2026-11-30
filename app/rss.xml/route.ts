import { getAllWritingItems } from "@/lib/articles";
import { site } from "@/lib/site";

const SITE_URL = "https://www.pranshugupta.in";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const items = await getAllWritingItems();

  const itemXml = items
    .map((item) => {
      const link = item.href.startsWith("http")
        ? item.href
        : `${SITE_URL}${item.href}`;
      const pubDate = new Date(item.date).toUTCString();
      const description = item.excerpt ? escapeXml(item.excerpt) : "";
      return `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${description}</description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(site.name)} — Writing</title>
    <link>${SITE_URL}/writing</link>
    <description>Articles on Android, Kotlin, Jetpack Compose, KMP, and on-device ML by ${escapeXml(site.name)}.</description>
    <language>en-in</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${itemXml}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
