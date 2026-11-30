import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getArticle } from "@/lib/articles";
import { estimateReadingMinutes, renderMarkdown } from "@/lib/markdown";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

type Props = {
  params: Promise<{ slug: string }>;
};

const dateFmt = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) {
    return { title: "Article not found — Pranshu Gupta" };
  }
  return {
    title: `${article.title} — Pranshu Gupta`,
    description: article.excerpt ?? article.title,
  };
}

async function ArticleDetail({ params }: Props) {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) {
    notFound();
  }

  const publishedDate = article.published_at ?? article.created_at;
  const body = article.body_md ?? "";
  const [html, readMinutes] = await Promise.all([
    body ? renderMarkdown(body) : Promise.resolve(""),
    Promise.resolve(body ? estimateReadingMinutes(body) : 1),
  ]);

  return (
    <main className="mt-12">
      <Link href="/writing" className="text-sm text-ink-muted hover:text-ink">
        Back to Writing
      </Link>

      <header className="mt-6">
        <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          {article.title}
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-ink-muted">
          <time dateTime={publishedDate}>
            {dateFmt.format(new Date(publishedDate))}
          </time>
          <span>{readMinutes} min read</span>
        </div>

        {article.tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-tile px-3 py-1 text-xs font-medium"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </header>

      {article.cover_url && (
        <div className="mt-8 overflow-hidden rounded-[24px] border border-outline bg-panel">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.cover_url}
            alt={article.title}
            className="max-h-[420px] w-full object-cover"
          />
        </div>
      )}

      {html && (
        <article
          className="prose-article mt-10 max-w-prose font-serif text-[1.0625rem]"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      )}
    </main>
  );
}

export default function ArticlePage(props: Props) {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-6 sm:pt-10">
      <SiteHeader />

      <Suspense
        fallback={
          <main className="mt-16 text-ink-muted">Loading article…</main>
        }
      >
        <ArticleDetail params={props.params} />
      </Suspense>

      <SiteFooter />
    </div>
  );
}
