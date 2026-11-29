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
- [ ] **Verify:** Vercel Function Region set to **Mumbai (bom1)** (Settings → Functions)
- [ ] **Verify:** GRANT SQL also appended to `supabase/migrations/0001_init.sql`
- [ ] **Verify:** both domains show a blue check in Vercel → Domains and https://pranshugupta.in loads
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
- **Email fixed:** placeholder `you@example.com` replaced with `pranshu.gupta@primeos.in` (now lives in `lib/site.ts`).
- Each page exports `metadata` (per-page `<title>` + description) for SEO.
- Remaining Phase 1 polish (optional): project **detail** pages (`/projects/[slug]`), copy/spacing tweaks, local screenshot check in light + dark + phone view. Then commit + push.

### Phase 2 — Make it data-driven: 🟡 IN PROGRESS (code done, wiring pending)

- [x] `/now` page added — reads `now_status` via `getNowStatus()` (tag `"now"`), shows mood emoji + the QuickSettings panel. `Now` added to the nav.
- [x] `app/api/revalidate/route.ts` — POST endpoint, secret-protected:
  - Auth via `x-revalidate-secret: <secret>` **or** `Authorization: Bearer <secret>`, constant-time compared to `REVALIDATE_SECRET`.
  - Tag resolution: `?tag=<tag>` (manual/testing) wins; else maps Supabase webhook body `table` → cache tag via `TABLE_TAGS`. Calls `revalidateTag(tag, profile)` using `TAG_PROFILES`.
  - Tested locally: no/wrong secret → 401, valid + tag → 200, webhook body (`table: now_status`) → revalidates `now`, no tag → 400.
- [x] `REVALIDATE_SECRET` generated and added to local `.env.local`.
- [ ] **TODO (you):** add `REVALIDATE_SECRET` to **Vercel** env (all environments, server-only — NO `NEXT_PUBLIC_` prefix), then Redeploy.
- [ ] **TODO (you):** create a **Supabase Database Webhook** on `now_status` (insert/update) → POST to `https://www.pranshugupta.in/api/revalidate` with header `x-revalidate-secret: <same secret>`. (Add webhooks for `projects`/`logs`/`articles` later as those readers land.)

### Phase 4 — Lab / workbench: 🟡 STARTED

- [x] Projects moved from static array to **Supabase `projects` table**. `lib/projects.ts` now exposes `getProjects()` and `getProject(slug)` (`"use cache"`, `cacheLife("hours")`, `cacheTag("projects")`). Home reads via `getProjects()`.
- [x] Migration `0002_projects_stack_seed.sql` — adds `stack text[]` column + seeds/upserts the 3 projects (`published = true`). Run in Supabase SQL Editor.
- [ ] Optional: add a Supabase webhook on the `projects` table → `/api/revalidate` (so edits show instantly; otherwise the `"projects"` cache refreshes within the "hours" window). Secret header same as the now webhook.
- [ ] Next: project detail pages `/projects/[slug]` (uses `getProject`), then `logs` timeline, GitHub commits, metric charts.

### Phases 3, 5, 6: ⏳ NOT STARTED (see roadmap, section 10)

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
      0001_init.sql
  .env.local            # NOT committed
```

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

### Phase 1 Step 1 code (provided, not yet confirmed applied)

Requires: `npm install lucide-react`

#### `app/globals.css`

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
    "Android developer learning machine learning. Projects, writing, and what I'm working on right now.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="bg-surface font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
```

#### `lib/projects.ts`

```ts
export type Project = {
  slug: string;
  title: string;
  summary: string;
  status: "Building" | "Shipped" | "Paused";
  stack: string[];
  link?: string;
};

export const projects: Project[] = [
  {
    slug: "protein-tracker",
    title: "Protein tracker",
    summary:
      "A free Android app that estimates protein from a photo of your meal or a scan of its label, with the model running on the phone.",
    status: "Building",
    stack: ["Kotlin", "Jetpack Compose", "On-device ML"],
  },
  {
    slug: "pranshugupta-in",
    title: "This website",
    summary:
      "My portfolio and lab notebook. I update it from an Android app I'm building alongside it.",
    status: "Building",
    stack: ["Next.js", "Supabase", "Kotlin"],
    link: "https://github.com/iampranshu2003/pranshugupta-in",
  },
];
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

#### `app/page.tsx`

(Replace `you@example.com` with my real email.)

```tsx
import Link from "next/link";
import { getNowStatus } from "@/lib/now";
import { projects } from "@/lib/projects";
import { QuickSettings } from "@/components/quick-settings";

export default async function Home() {
  const now = await getNowStatus();

  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-6 sm:pt-10">
      <header className="flex items-center justify-between">
        <Link href="/" className="font-semibold">
          Pranshu Gupta
        </Link>
        <nav className="flex gap-5 text-sm text-ink-muted">
          <Link href="/lab" className="hover:text-ink">Lab</Link>
          <Link href="/writing" className="hover:text-ink">Writing</Link>
          <Link href="/about" className="hover:text-ink">About</Link>
        </nav>
      </header>

      <div className="mt-8">
        <QuickSettings now={now} />
      </div>

      <section className="mt-16">
        <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
          Pranshu Gupta
        </h1>
        <p className="mt-5 max-w-xl text-lg text-ink-muted">
          Android developer at PrimeOS. I&apos;m learning machine learning by putting models
          inside the apps I build.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="mailto:you@example.com"
            className="rounded-full bg-primary px-5 py-2.5 font-medium text-on-primary"
          >
            Email me
          </a>
          <a
            href="https://github.com/iampranshu2003"
            className="rounded-full border border-outline px-5 py-2.5 font-medium hover:bg-panel"
          >
            GitHub
          </a>
        </div>
      </section>

      <section className="mt-20" aria-labelledby="projects">
        <h2 id="projects" className="text-xl font-semibold">Projects</h2>
        <ul className="mt-6 divide-y divide-outline border-y border-outline">
          {projects.map((p) => (
            <li key={p.slug} className="py-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-lg font-medium">
                  {p.link ? (
                    <a href={p.link} className="hover:text-primary">{p.title}</a>
                  ) : (
                    p.title
                  )}
                </h3>
                <span className="shrink-0 rounded-full bg-tile px-3 py-1 text-xs">{p.status}</span>
              </div>
              <p className="mt-2 max-w-prose text-ink-muted">{p.summary}</p>
              <p className="mt-3 text-sm text-ink-muted">{p.stack.join(", ")}</p>
            </li>
          ))}
        </ul>
      </section>

      <footer className="mt-24 text-sm text-ink-muted">
        © 2026 Pranshu Gupta
      </footer>
    </div>
  );
}
```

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

### Phase 1 — Static portfolio (in progress)
Home page (section 7), About page (PrimeOS work, skills, contact), project detail pages, `/lab` and `/writing` placeholders, copy/spacing polish. Ship it on the domain early.

### Phase 2 — Make it data-driven
- `/now` page reading `now_status`.
- `app/api/revalidate/route.ts`: POST endpoint protected by `REVALIDATE_SECRET` (server-only env var) that calls `revalidateTag("now")` (and later tags like `"projects"`, `"logs"`, `"articles"`).
- Supabase **Database Webhook** on insert/update of relevant tables → calls the revalidate endpoint with the secret.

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

## 11. Immediate next steps

1. ✅ Phase 1 Step 1 code applied + verified (tsc + eslint clean). Shared components extracted, email fixed, `/about` `/lab` `/writing` pages added.
2. **Run locally** (`npm run dev`) and eyeball all 4 routes in light + dark + phone view; tweak copy/spacing.
3. `git add . && git commit -m "feat: about/lab/writing pages + shared layout components" && git push` → Vercel auto-deploys.
4. Confirm the leftover Phase 0 checks (bom1 region, GRANTs in migration file, domain blue checks).
5. Continue Phase 1 (optional polish): project detail pages at `/projects/[slug]`.
6. Then move to **Phase 2** (data-driven `/now` page + `/api/revalidate` route + Supabase DB webhook).

> Note: section 7 shows the *original* Step-1 code. The home page has since been refactored to use the shared components in `components/` and `lib/site.ts` (see section 4). Treat section 4's component list as the current structure.
