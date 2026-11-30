import { cacheLife, cacheTag } from "next/cache";
import { supabase } from "@/lib/supabase";

export type MediumArticle = {
  title: string;
  date: string; // ISO yyyy-mm-dd (publication date on Medium)
  url: string;
  excerpt: string;
  tags: string[];
};

export type PublishedArticle = {
  slug: string;
  title: string;
  excerpt: string | null;
  body_md: string | null;
  cover_url: string | null;
  tags: string[];
  published_at: string | null;
  created_at: string;
};

export type WritingListItem = {
  id: string;
  kind: "native" | "medium";
  title: string;
  date: string;
  href: string;
  excerpt: string | null;
  tags: string[];
};

const COLUMNS =
  "slug, title, excerpt, body_md, cover_url, tags, published_at, created_at";

// Reads published native articles from Supabase.
// Cache tag `"articles"` matches TABLE_TAGS / TAG_PROFILES in app/api/revalidate/route.ts.
export async function getPublishedArticles(): Promise<PublishedArticle[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("articles");

  const { data, error } = await supabase
    .from("articles")
    .select(COLUMNS)
    .order("published_at", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return (data ?? []) as PublishedArticle[];
}

export async function getArticle(
  slug: string,
): Promise<PublishedArticle | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("articles");

  const { data, error } = await supabase
    .from("articles")
    .select(COLUMNS)
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return (data as PublishedArticle | null) ?? null;
}

// Articles published on Medium (@iampranshu2003), newest first.
export const mediumArticles: MediumArticle[] = [
  {
    title: "Kotlin Coroutines & Flow — Part 1",
    date: "2025-11-09",
    url: "https://medium.com/@iampranshu2003/kotlin-coroutines-flow-part-1-4a16ed6f2d18",
    excerpt:
      "A tour through asynchronous programming on Android — threads, handlers, callbacks, AsyncTask and executors — before modern Kotlin coroutines.",
    tags: ["Kotlin", "Coroutines"],
  },
  {
    title: "Sending HTTP POST Requests with Retrofit in Android",
    date: "2025-02-07",
    url: "https://medium.com/@iampranshu2003/sending-http-post-requests-with-retrofit-in-android-81e119d785a8",
    excerpt:
      "How to send POST requests with Retrofit — setup, data models, service configuration, and handling server responses.",
    tags: ["Retrofit", "Networking"],
  },
  {
    title:
      "Mastering WorkManager: Sequential & Parallel Chaining and Periodic Work",
    date: "2025-02-07",
    url: "https://medium.com/@iampranshu2003/mastering-workmanager-in-android-sequential-and-parallel-chaining-and-periodic-work-requests-e8b853ba1735",
    excerpt:
      "Chaining background tasks sequentially and in parallel with WorkManager, plus scheduling periodic work requests.",
    tags: ["WorkManager", "Android"],
  },
  {
    title: "Mastering WorkManager in Android — A Comprehensive Guide (Part 2)",
    date: "2025-02-07",
    url: "https://medium.com/@iampranshu2003/mastering-workmanager-in-android-a-comprehensive-guide-2-f529f362ad28",
    excerpt:
      "WorkManager fundamentals — constraints, input/output data handling, and observing work status with LiveData.",
    tags: ["WorkManager", "Android"],
  },
  {
    title: "Mastering Background Tasks with WorkManager (Part 1)",
    date: "2025-02-06",
    url: "https://medium.com/@iampranshu2003/mastering-background-tasks-in-android-with-workmanager-a-comprehensive-guide-1-89c571a9f686",
    excerpt:
      "Why WorkManager beats older background-scheduling approaches, and a look at its advanced features.",
    tags: ["WorkManager", "Android"],
  },
  {
    title: "Mastering Android Notifications — A Step-by-Step Guide (Part 2)",
    date: "2025-02-02",
    url: "https://medium.com/@iampranshu2003/mastering-android-notifications-a-step-by-step-guide-2-fda45518038a",
    excerpt:
      "Adding action buttons to notifications that trigger intents and open specific activities from the drawer.",
    tags: ["Notifications", "Android"],
  },
  {
    title: "Mastering Android Notifications — A Step-by-Step Guide (Part 1)",
    date: "2025-02-02",
    url: "https://medium.com/@iampranshu2003/mastering-android-notifications-a-step-by-step-guide-1-d1d1f8f63f29",
    excerpt:
      "Creating notifications in Android — channels, permissions for Android 13+, and displaying them to users.",
    tags: ["Notifications", "Android"],
  },
  {
    title:
      "Retrofit with Coroutines: Query & Path Parameters and HttpLoggingInterceptor",
    date: "2025-01-31",
    url: "https://medium.com/@iampranshu2003/retrofit-with-coroutines-query-and-path-parameters-and-httplogginginterceptor-9d3d6f0c9014",
    excerpt:
      "Using query and path parameters in Retrofit with coroutines, logging network calls, and configuring timeouts.",
    tags: ["Retrofit", "Coroutines"],
  },
  {
    title: "Retrofit with Kotlin Coroutines",
    date: "2025-01-30",
    url: "https://medium.com/@iampranshu2003/retrofit-with-kotlin-coroutines-37a3fc11b881",
    excerpt:
      "Retrofit's coroutines support — dropping callbacks and cutting boilerplate for network communication.",
    tags: ["Retrofit", "Coroutines"],
  },
  {
    title: "Room Database Migrations: AutoMigrations (Part 1)",
    date: "2025-01-30",
    url: "https://medium.com/@iampranshu2003/room-database-migrations-automigrations-part-1-56fe18c8e03a",
    excerpt:
      "Using Room's automated migrations to add columns while preserving user data across database updates.",
    tags: ["Room", "Database"],
  },
];

export async function getAllWritingItems(): Promise<WritingListItem[]> {
  const native = await getPublishedArticles();

  const nativeItems: WritingListItem[] = native.map((a) => ({
    id: `native:${a.slug}`,
    kind: "native",
    title: a.title,
    date: a.published_at ?? a.created_at,
    href: `/writing/${a.slug}`,
    excerpt: a.excerpt,
    tags: a.tags,
  }));

  const mediumItems: WritingListItem[] = mediumArticles.map((a) => ({
    id: `medium:${a.url}`,
    kind: "medium",
    title: a.title,
    date: a.date,
    href: a.url,
    excerpt: a.excerpt,
    tags: a.tags,
  }));

  return [...nativeItems, ...mediumItems].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}
