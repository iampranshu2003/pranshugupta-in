-- ===== Types =====
create type log_type as enum ('note', 'image', 'diagram', 'metric', 'milestone');
create type project_status as enum ('building', 'paused', 'shipped', 'archived');

-- ===== Owner check (only you can write) =====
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
  github_repo text,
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
  metrics_json jsonb,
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
