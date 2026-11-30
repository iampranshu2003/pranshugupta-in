import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

// Maps a Supabase table to the cache tag used by the functions that read it.
// Add a row here whenever a new "use cache" reader gets a new cacheTag().
const TABLE_TAGS: Record<string, string> = {
  now_status: "now",
  projects: "projects",
  logs: "logs",
  articles: "articles",
};

// Next 16's revalidateTag(tag, profile) needs the cacheLife profile. Keep each
// tag's profile matching the cacheLife() used by its reader (e.g. lib/now.ts
// uses cacheLife("minutes")). Unknown tags fall back to "default".
const TAG_PROFILES: Record<string, string> = {
  now: "minutes",
  projects: "hours",
  logs: "hours",
  articles: "hours",
  commits: "hours",
};

function constantTimeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) return false;
  return timingSafeEqual(ab, bb);
}

// Accepts the secret as `x-revalidate-secret: <secret>` or `Authorization: Bearer <secret>`.
function providedSecret(req: NextRequest): string | null {
  const direct = req.headers.get("x-revalidate-secret");
  if (direct) return direct;
  const auth = req.headers.get("authorization");
  if (auth?.startsWith("Bearer ")) return auth.slice("Bearer ".length);
  return null;
}

export async function POST(req: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json(
      { error: "REVALIDATE_SECRET is not configured" },
      { status: 500 },
    );
  }

  const provided = providedSecret(req);
  if (!provided || !constantTimeEqual(provided, secret)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Resolve which tag(s) to revalidate: explicit ?tag= wins (handy for manual
  // testing); otherwise map from the Supabase webhook payload's `table`.
  const tag = new URL(req.url).searchParams.get("tag");
  let tags: string[] = [];

  if (tag) {
    tags = [tag];
  } else {
    const body = (await req.json().catch(() => null)) as {
      table?: string;
    } | null;
    const mapped = body?.table ? TABLE_TAGS[body.table] : undefined;
    if (mapped) tags = [mapped];
  }

  if (tags.length === 0) {
    return NextResponse.json(
      { error: "No cache tag resolved from request" },
      { status: 400 },
    );
  }

  for (const t of tags) revalidateTag(t, TAG_PROFILES[t] ?? "default");

  return NextResponse.json({ revalidated: true, tags, now: Date.now() });
}
