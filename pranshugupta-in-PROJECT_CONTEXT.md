# pranshugupta.in — Project Context & Handoff

> Paste this whole file into any LLM before asking for help. It describes what the project is, every decision made so far, the exact current state, known gotchas, and the roadmap.

---

## 1. How to work with me (instructions for the LLM)

- I'm **Pranshu**, an **Android & Multiplatform developer — SDE 1 at Primebook, based in Delhi** (Kotlin, Jetpack Compose, Kotlin/Compose Multiplatform, AOSP). 3+ years in Android. Going deeper on system design + backend, and teaching myself ML through side projects. I'm comfortable with Android, newer to web (Next.js, Supabase, DNS).
  - Public contact email on the site: `pranshugupta.dev@gmail.com` (dev email). Other emails on file: `iampranshu2003@gmail.com` (LinkedIn), `pranshu.gupta@primeos.in` (work).
  - GitHub `iampranshu2003`; LinkedIn `in/pranshuandroiddev`; blog `medium.com/@iampranshu2003`; X `Pranshu33512397`.
  - Tech stack (from resume): Kotlin, Swift, Java, Python, SQL · Jetpack Compose, Compose Multiplatform (KMP), Android SDK, iOS/UIKit · Ktor, Koin, Dagger Hilt, Coroutines/Flow, Retrofit, Room, Firebase, GCP · MVVM/MVI, Clean Architecture, DI, CI/CD.
  - Experience: SDE 1 @ Primebook (current) · Android Developer Intern @ Neso Academy (KMP education app, 100k+ users) · Android Developer Intern @ Epilepto Systems (DhyanApp, 5k+ downloads, 4.8★). Education: B.Tech CSIT, KIET (2022–2026). Awards: VP Technocrats (250-member club); 1st place IEEE Hackathon Jaipur 2023 (CV road-safety app).
  - **Current role = system-app dev for PrimeOS** (Primebook's Android-based OS). About page summarizes this at theme level (not ticket detail): Printing (PrimePrint v2 + built-in print service: USB/BT/LAN thermal, print-to-PDF), Platform security (sideload scanning, real-time protection), System UI (Quick Settings → Compose on Android 16, Task Manager), Input & accessibility (game key-mapping, accessibility tooling). Keep the site at this altitude — don't publish internal ticket/review specifics.
  - Real personal projects: **SkinVeda** (Android AI/CV skincare app, CameraX + Firebase), Grocery Delivery app (MVVM/GraphQL/Hilt), plus the planned **protein tracker** (on-device ML).
- I prefer **casual Hinglish** (Hindi + English mix). Explain step by step, one phase at a time.
- I'm on **macOS**, project lives at `~/dev/pranshugupta-in`, editor is **VS Code** (I use VS Code's built-in terminal; the `code` shell command was not set up initially).
- Give exact file paths and full file contents when changing code. Tell me when a dev-server restart is needed.
- Never ask me to put secret keys in the website or Android app. Security is handled by Supabase Auth + Row Level Security.

---

## 2. What we're building

A personal website at **https://pranshugupta.in** that is:

1. **A portfolio** — the home page is a clean, cool, simple portfolio.
2. **A blog** — I post articles I write.
3. **A "now" section** — what I'm building, what I'm studying/reading, where I am (city only).
4. **A public "lab notebook" / workstation** — per-project timelines of daily progress: notes, screenshots, Mermaid diagrams, GitHub commits, ML training metric charts.
5. **Updated from my own Android app** — I post status, logs, and articles from my phone; the site updates within seconds.

---

## 3. Architecture

```
[Android app]  --writes-->  [Supabase: Postgres + Auth + Storage]  <--reads--  [Website: Next.js on Vercel]
 (me, logged in)                (single source of truth)                       (pranshugupta.in, public)
                                        ^
                     [GitHub API] + [optional Python logger from ML training scripts]
```

| Piece | Choice | Notes |
|---|---|---|
| Website | **Next.js 16.4.6** (App Router, Turbopack, TypeScript) | **Cache Components is enabled** (see gotchas) |
| Styling | **Tailwind CSS v4** | Tokens defined via CSS variables + `@theme inline` |
| Hosting | **Vercel** (Hobby plan) | Auto-deploys on every push to `main` |
| Database/Auth/Storage | **Supabase** (free tier), region **South Asia (Mumbai)** | Postgres + RLS, Storage bucket `media` |
| Android app (planned) | Kotlin + Jetpack Compose + `supabase-kt` | Private app, only I use it |
| Domain | `pranshugupta.in`, registered at **GoDaddy** | DNS managed in GoDaddy |
| Code repo | `https://github.com/iampranshu2003/pranshugupta-in` | Branch `main` |

**Write path:** Android app logs in as my Supabase user → writes directly to tables (RLS allows only my UID to write) → (Phase 2) a Supabase database webhook calls a Next.js `/api/revalidate` route → that route revalidates cache tags (e.g. `"now"`) → site updates.

---

## 4. Current status

### Phase 0 — Setup: ✅ DONE

- [x] Next.js app created with "recommended defaults" (**no `src/` folder** — `app/` and `lib/` are at the project root)
- [x] `@supabase/supabase-js` installed
- [x] Repo pushed to GitHub (`iampranshu2003/pranshugupta-in`)
- [x] Supabase project created (Mumbai), owner user created, public signups disabled
- [x] Schema + RLS + storage bucket created (SQL in section 6)
- [x] Extra GRANTs added (fixed "permission denied for table now_status")
- [x] `.env.local` created locally, site reads `now_status` successfully
- [x] Vercel project created, env vars added (Production, Preview, Development), redeployed, works on `pranshugupta-in.vercel.app`
- [x] Domain added in Vercel, GoDaddy DNS switched from GitHub Pages to Vercel
- [x] GRANT SQL present in `supabase/migrations/0001_init.sql` (verified)
- [x] Domain live — `https://www.pranshugupta.in` loads and serves the app (apex 308-redirects to www)
- [ ] **Verify:** Vercel Function Region set to **Mumbai (bom1)** (Settings → Functions) — still unconfirmed
- [ ] Optional cleanup: old GitHub Pages repo (probably named `iampranshu2003.github.io`) — remove custom domain / disable Pages / archive. Not urgent; DNS no longer points to GitHub.

### Phase 1 — Static portfolio: 🟢 MOSTLY DONE

- Design direction chosen (section 8).
- Step 1 code **applied and verified** (typecheck + eslint clean): `globals.css`, `layout.tsx`, `lib/projects.ts`, `components/quick-settings.tsx`, `app/page.tsx`, `lucide-react` installed.
- **Refactor (senior pass):** shared UI extracted so nothing is duplicated across pages —
  - `lib/site.ts` — single source for name/email/github/nav/copyright year.
  - `components/site-header.tsx` — client component, highlights the active nav link via `usePathname()`.
  - `components/site-footer.tsx` — reads year from `site.ts` (hardcoded, not `new Date()`, per gotcha #2).
  - `components/contact-links.tsx` — the Email/GitHub button pair, used on home + about.
  - `components/coming-soon.tsx` — reusable placeholder panel (matches design tokens + `.shade` motion).
- **Pages that no longer 404:** `/about` (real content — intro, skills grid, contact), `/lab` and `/writing` (clean "coming soon" placeholders).
- **Contact centralized** in `lib/site.ts` — public email is `pranshugupta.dev@gmail.com`, plus GitHub / LinkedIn / Medium / X links (the old `you@example.com` placeholder is long gone).
- Each page exports `metadata` (per-page `<title>` + description) for SEO.
- Remaining Phase 1 polish (optional): project **detail** pages (`/projects/[slug]`), copy/spacing tweaks, local screenshot check in light + dark + phone view. Then commit + push.

### Phase 2 — Make it data-driven: ✅ DONE (live end-to-end)

- [x] `/now` page — reads `now_status` via `getNowStatus()` (tag `"now"`), shows mood emoji + the QuickSettings panel. `Now` added to the nav.
- [x] `app/api/revalidate/route.ts` — POST endpoint, secret-protected:
  - Auth via `x-revalidate-secret: <secret>` **or** `Authorization: Bearer <secret>`, constant-time compared to `REVALIDATE_SECRET`.
  - Tag resolution: `?tag=<tag>` (manual/testing) wins; else maps Supabase webhook body `table` → cache tag via `TABLE_TAGS`. Calls `revalidateTag(tag, profile)` using `TAG_PROFILES`.
- [x] `REVALIDATE_SECRET` in local `.env.local` **and** in Vercel env (all 3 environments, Secret type, no `NEXT_PUBLIC_`). Verified in production: valid secret → 200, wrong secret → 401.
- [x] **Supabase Database Webhook live** on `now_status` (insert + update) → POST `https://www.pranshugupta.in/api/revalidate`, header `x-revalidate-secret`. Confirmed working: changing `location_city` to `Delhi` via SQL propagated to the live site within seconds.
- Note: `now` cache is `cacheLife("minutes")`, so even without the webhook the site refreshes within ~1 min; the webhook just makes it instant.
- [ ] Later: add the same webhook for `projects`/`logs`/`articles` tables as those readers land (same URL + header, just pick the table).

### Phase 3 — Android app MVP: ✅ DONE (APK built at `~/dev/pranshugupta-app`)

- [x] Separate Kotlin + Jetpack Compose + `supabase-kt` project created at `~/dev/pranshugupta-app` (`minSdk 26`, `compileSdk 36`, AGP 9).
- [x] Reads `SUPABASE_URL` + `SUPABASE_PUBLISHABLE_KEY` from gitignored `local.properties` into `BuildConfig` (zero secret keys).
- [x] Owner email/password login (`LoginScreen`), live "Now" editor (`NowScreen`), and "New Log" composer (`NewLogScreen` with project picker, log type chips, Markdown note, Android Photo Picker upload to `media` bucket, Mermaid diagram input, and `key=value` metrics parser).
- [x] Verified with `./gradlew assembleDebug`.

### Phase 4 — Lab / workbench: ✅ DONE (live)

- [x] Projects read from Supabase `projects` table (`lib/projects.ts`, `getProjects()` + `getProject(slug)`). `0003_airsplit_project.sql` unpublished `skinveda` and added `airsplit`.
- [x] Project detail pages `/projects/[slug]` (`generateStaticParams` + `<Suspense>` Partial Prerender + `generateMetadata`, status, stack chips, GitHub link, progress log timeline, recent GitHub commits, and Recharts ML metric charts).
- [x] Real `/lab` page with 34-week GitHub-style `ActivityHeatmap`, live projects list, and recent logs feed (`lib/logs.ts`, `cacheTag("logs")`).
- [x] `MermaidDiagram` client renderer (dynamic `mermaid` import, strict security, auto light/dark theme) + `getRecentCommits` (`lib/github.ts`, `cacheTag("commits")`).

### Phase 5 — Writing (Website): ✅ DONE (live)

- [x] `lib/markdown.ts` — server-side Markdown (`marked`) + Shiki dual-theme (`github-light`/`github-dark`) syntax highlighting + reading time estimator. Also wired into `LogEntryItem`.
- [x] `lib/articles.ts` — Supabase `getPublishedArticles()` / `getArticle(slug)` (`cacheTag("articles")`) merged newest-first with the 10 Medium articles on `/writing`.
- [x] Native article pages `/writing/[slug]` with `Literata` serif typography, tags, reading time, cover image, and Partial Prerender.
- [x] Live RSS 2.0 feed at `/rss.xml`.

### Phase 6 — Polish & extras: 🟢 WEBSITE DONE (Android extras optional)

- [x] SEO: `app/robots.ts`, dynamic `app/sitemap.ts`, `metadataBase` + OpenGraph/Twitter tags + RSS alternate link in `app/layout.tsx`.
- [x] Dynamic OpenGraph share card (`app/opengraph-image.tsx`).
- [x] Vercel Analytics (`@vercel/analytics/next`) in `app/layout.tsx`.
- [ ] Optional next: Android share-sheet target, Quick Settings tile, article editor tab in `pranshugupta-app`, and Python ML metric logger helper.

---

## 5. Environment & config details

### Local

- macOS, Node.js LTS (≥ 20.9), npm 10.9.2 (ignore the npm 12 upgrade notice for now)
- Project path: `~/dev/pranshugupta-in` (deliberately NOT on Desktop — iCloud sync + `node_modules` = pain)
- Dev server: `npm run dev` → http://localhost:3000 (also reachable on phone via the LAN "Network" URL printed by Next)

### Folder structure (current / intended)

```
pranshugupta-in/
  app/
    globals.css
    layout.tsx
    page.tsx            # home
    about/page.tsx      # ✅ real content
    lab/page.tsx        # ✅ coming-soon placeholder
    writing/page.tsx    # ✅ lists Medium articles (links out)
    now/page.tsx        # ✅ full "now" page (reads now_status)
    api/revalidate/route.ts  # ✅ secret-protected cache-bust endpoint
  components/
    quick-settings.tsx  # the live "now" panel
    site-header.tsx     # shared nav (client, active-link aware)
    site-footer.tsx     # shared footer
    contact-links.tsx   # Email/GitHub buttons (home + about)
    coming-soon.tsx     # reusable placeholder panel
  lib/
    supabase.ts
    now.ts
    projects.ts         # ✅ reads from Supabase (getProjects/getProject, tag "projects")
    articles.ts         # static Medium articles (from RSS), moves to Supabase in Phase 5
    site.ts             # name/email/github/nav/year — single source of truth
  supabase/
    migrations/
      0001_init.sql                 # schema + RLS + GRANTs + seed (already run)
      0002_projects_stack_seed.sql  # projects.stack column + seed 3 projects (already run)
  .env.local            # NOT committed
```

> Migration files are a **record** of SQL already run in the Supabase SQL Editor. There is no automated migration runner — new SQL is pasted into the dashboard by hand (see gotcha #4). The schema can only be written by the owner (RLS), so an LLM cannot apply it directly — it must hand the SQL to Pranshu to run.

### Environment variables

`.env.local` (local) and Vercel (all three environments, type "Config"):

```bash
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

- The publishable (formerly "anon") key is safe to expose because RLS protects the data.
- **Never** use the secret / service_role key in the website or the Android app.
- `REVALIDATE_SECRET` (server-only, **no** `NEXT_PUBLIC_` prefix) — added to local `.env.local`. Still needs adding to Vercel env + used as the `x-revalidate-secret` header in the Supabase webhook. Regenerate with `openssl rand -hex 32` if ever leaked.

### Supabase

- Region: South Asia (Mumbai)
- Owner user UID: `81b1ed9d-589d-48d2-b9d4-39387c0dc869` (used in `is_owner()`; not a secret)
- Authentication → "Allow new users to sign up" is **OFF**. Users can only be created from the dashboard.
- Storage bucket: `media` (public read, owner-only write)

### Vercel

- Project: `pranshugupta-in`, Hobby plan
- Domains: `www.pranshugupta.in` is the primary (Production); `pranshugupta.in` **308-redirects to www**. (Could be flipped later to make the apex primary; DNS stays the same.)
- Function region should be **bom1 (Mumbai)** to sit next to the database.

### DNS at GoDaddy (final state)

| Type | Name | Value |
|---|---|---|
| A | `@` | `216.198.79.1` (Vercel) |
| CNAME | `www` | `05bbfd3b78c75b82.vercel-dns-017.com.` (Vercel) |
| NS / SOA | `@` | GoDaddy defaults — don't touch |
| CNAME | `_domainconnect` | GoDaddy internal — don't touch |
| TXT | `_dmarc` | Email security — don't touch |

All four GitHub Pages A records (`185.199.108–111.153`) and the old `www → iampranshu2003.github.io` CNAME were removed.

---

## 6. Database schema (full SQL — `supabase/migrations/0001_init.sql`)

This has already been run successfully in the Supabase SQL Editor. Do **not** re-run it on the same project (types/tables already exist).

```sql
-- ===== Types =====
create type log_type as enum ('note', 'image', 'diagram', 'metric', 'milestone');
create type project_status as enum ('building', 'paused', 'shipped', 'archived');

-- ===== Owner check (only Pranshu can write) =====
create or replace function public.is_owner()
returns boolean language sql stable as $$
  select auth.uid() = '81b1ed9d-589d-48d2-b9d4-39387c0dc869'::uuid
$$;

-- ===== updated_at helper =====
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ===== Now status (single row) =====
create table now_status (
  id            int primary key default 1 check (id = 1),
  building      text,
  studying      text,
  reading       text,
  location_city text,
  mood_emoji    text,
  updated_at    timestamptz not null default now()
);

-- ===== Projects =====
create table projects (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  title       text not null,
  summary     text,
  status      project_status not null default 'building',
  github_repo text,                -- "owner/repo"
  cover_url   text,
  featured    boolean not null default false,
  published   boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ===== Logs (daily progress entries) =====
create table logs (
  id           uuid primary key default gen_random_uuid(),
  project_id   uuid not null references projects(id) on delete cascade,
  type         log_type not null default 'note',
  body_md      text,
  image_url    text,
  mermaid      text,
  metrics_json jsonb,               -- e.g. {"epoch": 5, "loss": 0.42, "acc": 0.88}
  published    boolean not null default true,
  created_at   timestamptz not null default now()
);
create index logs_project_created_idx on logs (project_id, created_at desc);

-- ===== Articles =====
create table articles (
  id           uuid primary key default gen_random_uuid(),
  slug         text unique not null,
  title        text not null,
  excerpt      text,
  body_md      text,
  cover_url    text,
  tags         text[] not null default '{}',
  published    boolean not null default false,
  published_at timestamptz,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- ===== Triggers =====
create trigger now_status_updated before update on now_status for each row execute function set_updated_at();
create trigger projects_updated   before update on projects   for each row execute function set_updated_at();
create trigger articles_updated   before update on articles   for each row execute function set_updated_at();

-- ===== Row Level Security =====
alter table now_status enable row level security;
alter table projects   enable row level security;
alter table logs       enable row level security;
alter table articles   enable row level security;

create policy "public read" on now_status for select using (true);
create policy "owner write" on now_status for all using (is_owner()) with check (is_owner());

create policy "public read" on projects for select using (published or is_owner());
create policy "owner write" on projects for all using (is_owner()) with check (is_owner());

create policy "public read" on logs for select using (published or is_owner());
create policy "owner write" on logs for all using (is_owner()) with check (is_owner());

create policy "public read" on articles for select using (published or is_owner());
create policy "owner write" on articles for all using (is_owner()) with check (is_owner());

-- ===== Storage bucket for images =====
insert into storage.buckets (id, name, public) values ('media', 'media', true);

create policy "owner upload" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and is_owner());
create policy "owner update" on storage.objects for update to authenticated
  using (bucket_id = 'media' and is_owner());
create policy "owner delete" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and is_owner());

-- ===== Seed =====
insert into now_status (id, building, studying, location_city, mood_emoji)
values (1, 'Protein tracker app (on-device ML)', 'Deep learning', 'Delhi', '🛠️');

-- ===== GRANTs (added after "permission denied for table now_status") =====
-- New Supabase projects don't auto-grant SQL-created tables to anon/authenticated.
-- GRANT = can the role touch the table at all; RLS = which rows.
grant usage on schema public to anon, authenticated;

grant select on now_status, projects, logs, articles to anon, authenticated;
grant insert, update, delete on now_status, projects, logs, articles to authenticated;

grant execute on function public.is_owner() to anon, authenticated;
```

**Later migration — `0002_projects_stack_seed.sql` (already run):** `alter table projects add column if not exists stack text[] not null default '{}';` plus an upsert seeding `skinveda`, `protein-tracker`, `pranshugupta-in` (all `published = true`). So the live `projects` table = schema above **+ a `stack text[]` column**.

**Rule for future tables:** every new table needs (1) `enable row level security`, (2) a public-read policy and an owner-write policy, and (3) explicit GRANTs like above.

---

## 7. Current code

### `lib/supabase.ts` (working)

```ts
import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);
```

### `lib/now.ts` (working)

```ts
import { cacheLife, cacheTag } from "next/cache";
import { supabase } from "@/lib/supabase";

export async function getNowStatus() {
  "use cache";
  cacheLife("minutes");
  cacheTag("now");

  const { data, error } = await supabase.from("now_status").select("*").single();
  if (error) throw new Error(error.message);
  return data;
}
```

The `"now"` cache tag is what the Phase 2 revalidate route will invalidate when the phone updates status.

> ⚠️ **The repo is the source of truth for code.** The snippets below are the stable, load-bearing files worth having inline. For everything else, see the **Code map** at the end of this section and read the actual files — they've evolved past the original "Step 1" drafts.

### `app/globals.css` (design tokens — current)

```css
@import "tailwindcss";

:root {
  --surface: #f3f5f8;
  --panel: #ffffff;
  --tile: #d9e3f7;
  --ink: #1b1e24;
  --ink-muted: #5b6270;
  --outline: #c9ced8;
  --primary: #2f5bd3;
  --on-primary: #ffffff;
  color-scheme: light;
}

@media (prefers-color-scheme: dark) {
  :root {
    --surface: #121419;
    --panel: #1c1f26;
    --tile: #2a3550;
    --ink: #e3e5eb;
    --ink-muted: #a0a6b3;
    --outline: #353a46;
    --primary: #a9c1ff;
    --on-primary: #0f2b6b;
    color-scheme: dark;
  }
}

@theme inline {
  --color-surface: var(--surface);
  --color-panel: var(--panel);
  --color-tile: var(--tile);
  --color-ink: var(--ink);
  --color-ink-muted: var(--ink-muted);
  --color-outline: var(--outline);
  --color-primary: var(--primary);
  --color-on-primary: var(--on-primary);
  --font-sans: var(--font-figtree), system-ui, sans-serif;
  --font-serif: var(--font-literata), Georgia, serif;
}

:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: 3px;
  border-radius: 6px;
}

@keyframes shade-drop {
  from { transform: translateY(-20px); opacity: 0; }
  to   { transform: none; opacity: 1; }
}

.shade {
  animation: shade-drop 600ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

@media (prefers-reduced-motion: reduce) {
  .shade { animation: none; }
}
```

#### `app/layout.tsx`

```tsx
import type { Metadata } from "next";
import { Figtree, Literata } from "next/font/google";
import "./globals.css";

const sans = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const serif = Literata({ subsets: ["latin"], variable: "--font-literata" });

export const metadata: Metadata = {
  title: "Pranshu Gupta",
  description:
    "Android & Multiplatform developer (Kotlin, Jetpack Compose, KMP). SDE 1 at Primebook, Delhi. Projects, writing, and what I'm working on right now.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="bg-surface font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
```

### `lib/projects.ts` (reads from Supabase — current)

```ts
import { cacheLife, cacheTag } from "next/cache";
import { supabase } from "@/lib/supabase";

export type ProjectStatus = "building" | "paused" | "shipped" | "archived";

export type Project = {
  slug: string;
  title: string;
  summary: string | null;
  status: ProjectStatus;
  github_repo: string | null;   // "owner/repo" — rendered as github.com/<repo>
  cover_url: string | null;
  stack: string[];
  featured: boolean;
};

// getProjects() — list, newest first (order by created_at desc)
// getProject(slug) — single project, or null
// Both: "use cache" + cacheLife("hours") + cacheTag("projects").
// RLS public-read only returns rows with published = true.
```

#### `components/quick-settings.tsx`

```tsx
import { Hammer, BookOpen, Library, MapPin } from "lucide-react";

type Now = {
  building: string | null;
  studying: string | null;
  reading: string | null;
  location_city: string | null;
  updated_at: string;
};

const dateFmt = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  timeZone: "Asia/Kolkata",
});

export function QuickSettings({ now }: { now: Now }) {
  const tiles = [
    { label: "Building", value: now.building, Icon: Hammer },
    { label: "Studying", value: now.studying, Icon: BookOpen },
    { label: "Reading", value: now.reading, Icon: Library },
    { label: "Based in", value: now.location_city, Icon: MapPin },
  ].filter((t) => t.value);

  return (
    <section
      aria-label="What I'm doing right now"
      className="shade rounded-[28px] bg-panel p-3 shadow-[0_8px_30px_-12px_rgba(27,30,36,0.25)] sm:p-4"
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {tiles.map(({ label, value, Icon }) => (
          <div key={label} className="flex items-center gap-3 rounded-[20px] bg-tile px-4 py-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-on-primary">
              <Icon size={18} aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-ink-muted">{label}</p>
              <p className="truncate font-medium">{value}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 px-2 text-xs text-ink-muted">
        Updated {dateFmt.format(new Date(now.updated_at))} from my phone
      </p>
      <div aria-hidden className="mx-auto mt-2 h-1 w-10 rounded-full bg-outline" />
    </section>
  );
}
```

### Code map (read the actual files for full content)

**Pages (`app/`)** — every page uses the shared `SiteHeader` / `SiteFooter` and the container `mx-auto max-w-3xl px-5 pb-24 pt-6 sm:pt-10`. Each exports `metadata` for SEO.

| File | What it does |
|---|---|
| `app/layout.tsx` | Root layout. Loads Figtree + Literata fonts, sets base `metadata`. |
| `app/globals.css` | Tailwind v4 + design tokens (see snippet above). |
| `app/page.tsx` | **Home.** `const [now, projects] = await Promise.all([getNowStatus(), getProjects()])`. Renders `SiteHeader`, `QuickSettings`, hero (name + system-app tagline + `ContactLinks`), and the projects list (status badge `capitalize`, title links to `github.com/<github_repo>` when present), then `SiteFooter`. |
| `app/about/page.tsx` | **About.** Intro (SDE 1 @ Primebook, system apps for PrimeOS), a focal **"Now at Primebook"** panel of icon-tiles (Printing / Platform security / System UI / Input & accessibility), an Experience timeline, grouped skill chips, Education, "Beyond work", and `ContactLinks`. Data is in local `const` arrays at the top of the file. |
| `app/now/page.tsx` | **Now.** `getNowStatus()` → heading + mood emoji + `QuickSettings` panel. |
| `app/writing/page.tsx` | **Writing.** Maps `articles` from `lib/articles.ts` → list (title links to Medium, date, excerpt, tag chips) + "Read more on Medium". |
| `app/lab/page.tsx` | **Lab.** `ComingSoon` placeholder describing the planned per-project timelines. |
| `app/api/revalidate/route.ts` | POST endpoint (see Phase 2). `TABLE_TAGS` (table→tag), `TAG_PROFILES` (tag→cacheLife), constant-time secret check, `revalidateTag(tag, profile)`. |

**Components (`components/`)** — `site-header.tsx` (client, active nav via `usePathname`), `site-footer.tsx`, `contact-links.tsx` (Email + GitHub + LinkedIn + Blog, from `lib/site.ts`), `coming-soon.tsx`, `quick-settings.tsx` (snippet above).

**Lib (`lib/`)** — `supabase.ts` + `now.ts` (snippets above), `projects.ts` (Supabase, snippet above), `articles.ts` (static Medium list), `site.ts` (name/role/email/all social links/nav/copyright year — **single source of truth for contact + nav**).

---

## 8. Design system & direction

**Identity:** Android & Multiplatform developer (SDE 1 at Primebook, Delhi); the site is controlled from his phone. The home page stays a portfolio; depth (articles, lab logs, project details) lives on other pages. His day job is Android/KMP engineering; ML is a personal side-project interest (e.g. the protein tracker), framed as "teaching myself ML", not his primary identity.

**Direction:** a light take on Android / Material You. The one memorable element is a **quick-settings-style panel** at the top of the home page showing live "now" data from Supabase (Building, Studying, Reading, Based in, last-updated date). Everything else stays quiet, clean and simple.

| Token | Light | Dark |
|---|---|---|
| surface | `#F3F5F8` | `#121419` |
| panel | `#FFFFFF` | `#1C1F26` |
| tile | `#D9E3F7` | `#2A3550` |
| ink | `#1B1E24` | `#E3E5EB` |
| ink-muted | `#5B6270` | `#A0A6B3` |
| outline | `#C9CED8` | `#353A46` |
| primary | `#2F5BD3` | `#A9C1FF` |
| on-primary | `#FFFFFF` | `#0F2B6B` |

- **Fonts:** Figtree (UI, headings, body), Literata (long-form articles, later).
- **Shapes:** panel 28px radius, tiles 20px, buttons/chips fully rounded.
- **Motion:** only one — the quick-settings panel drops in on page load (`.shade`), disabled under `prefers-reduced-motion`. No scattered fade-ins or hover effects on every card.
- **Dark mode:** follows the OS setting via `prefers-color-scheme`.
- **Avoid:** fake status bars/clocks, ALL-CAPS eyebrow labels, monospace "data" labels, `A · B · C` meta strings, arrows appended to links, identical rounded SaaS cards with shadows everywhere.
- **Quality floor:** responsive to mobile, visible keyboard focus, accessible contrast in both themes.

---

## 9. Gotchas learned so far

1. **Cache Components (Next 16):** `export const revalidate = 60` route config does **not** work. Use a function with `"use cache"` + `cacheLife(...)` + `cacheTag(...)` from `next/cache`.
2. **No current time on the server under Cache Components:** don't use `Date.now()` / `new Date()` (no args) in server components. Formatting a stored timestamp (`new Date(row.updated_at)`) is fine. For "2h ago"-style relative times, use a small client component.
3. **"permission denied for table X"** = missing GRANT, not RLS. New Supabase projects need explicit grants for SQL-created tables.
4. **Supabase SQL Editor runs only highlighted text** if something is selected. Clear selection before running a full script. UUID literals need single quotes: `'...'::uuid`.
5. **Env changes need a dev-server restart** (`Ctrl+C`, `npm run dev`). On Vercel, env changes need a **Redeploy**.
6. **No `src/` folder** in this project — paths are `app/...`, `lib/...`, `components/...`. The `@/` alias points at the project root.
7. Supabase free projects can pause after a period of inactivity; regular updates and site traffic should keep it active.
8. On Mac, don't write code in TextEdit (smart quotes break code).
9. **`revalidateTag` takes TWO args under Cache Components (Next 16):** `revalidateTag(tag, profile)` where `profile` is the cacheLife name (e.g. `"minutes"`) and must match the reader's `cacheLife(...)`. One-arg `revalidateTag("now")` fails type-check. See `TAG_PROFILES` in `app/api/revalidate/route.ts`.

---

## 10. Roadmap

### Phase 1 — Static portfolio ✅ DONE
Home, About, `/lab`, `/writing`, `/now`, shared components. Live on the domain.

### Phase 2 — Make it data-driven ✅ DONE
`/now` page, `/api/revalidate` endpoint, and the Supabase webhook are all live (see section 4).

### Phase 3 — Android app MVP (Kotlin + Compose + supabase-kt)
- Separate project at `~/dev/pranshugupta-app`.
- Login (email/password of the single owner account), "Now" editor, "New log" screen (pick project, markdown text, photo upload to `media` bucket, Mermaid text, metric values).
- Uses the publishable key + user login only. Never the secret key.

### Phase 4 — Lab / workbench
- Move projects from `lib/projects.ts` to the `projects` table.
- Project pages with log timelines; render Mermaid diagrams; images from Storage.
- Recent commits from the GitHub API for each project's `github_repo` (cached).
- Metric charts (e.g. Recharts) from `logs.metrics_json`; GitHub-style activity heatmap on home.

### Phase 5 — Writing
- **Current state:** `/writing` lists 10 Medium articles from static `lib/articles.ts` (pulled via Medium RSS `medium.com/feed/@iampranshu2003`), each linking out to Medium, newest first, with date/excerpt/tags + a "Read more on Medium" button. RSS only exposes the latest 10 — add older ones manually or migrate to Supabase.
- Markdown article editor in the app (with preview + publish toggle).
- Article pages on the site with code highlighting (Shiki), Literata for body text, RSS feed, auto-generated OG images, tags.

### Phase 6 — Polish & extras
- SEO, analytics (Vercel Analytics or Umami), page transitions (sparingly).
- Android share-sheet target (share screenshot/link → new log), Quick Settings tile / home-screen widget for one-tap status updates, draft autosave.
- Small Python helper for ML training scripts, e.g. `log_metric(project="protein-tracker", epoch=5, loss=0.42)`, that writes metrics to the `logs` table so they show up live on the lab page.

---

## 11. Where things stand & what's next

**Done & live:** Phase 0 (setup), Phase 1 (portfolio), Phase 2 (`/now`, `/api/revalidate`, webhook), Phase 3 (Android app MVP built at `~/dev/pranshugupta-app`), Phase 4 (`/projects/[slug]`, `/lab`, logs timeline, Mermaid, GitHub commits, Recharts metrics, activity heatmap), Phase 5 (native `/writing/[slug]`, Shiki + Literata, `/rss.xml`), Phase 6 website (SEO `robots.ts` / `sitemap.ts`, dynamic `opengraph-image.tsx`, Vercel Analytics).

**Optional next steps:**
1. Add Supabase webhooks on `projects`, `logs`, and `articles` tables pointing to `https://www.pranshugupta.in/api/revalidate` (same `x-revalidate-secret` header as `now_status`).
2. Install `~/dev/pranshugupta-app` APK on phone and post your first live Now update + AirSplit progress log.
3. Optional Phase 6 extras: Article editor tab + Share-Sheet target + Quick Settings tile in `pranshugupta-app`, plus a tiny Python `log_metric()` helper for ML scripts.

**Workflow reminders for the next LLM:**
- The whole app reads Supabase with the **publishable key**; writes are owner-only via RLS. An LLM **cannot** change DB data or schema directly — generate the SQL and hand it to Pranshu to run in the Supabase SQL Editor (then revalidate the relevant tag, or rely on cacheLife / a webhook).
- After any `cacheTag`/`cacheLife` change, keep `TAG_PROFILES` in `app/api/revalidate/route.ts` in sync (gotcha #9).
- `git push` to `main` auto-deploys on Vercel. Verify builds with `npm run build` (it fetches live Supabase data at build time, so DB seed must exist first).
- `REVALIDATE_SECRET` lives in `.env.local` + Vercel env only — never in the repo or any committed doc.
