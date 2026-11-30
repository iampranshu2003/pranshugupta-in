-- 0003: unpublish skinveda and add AirSplit to projects.
-- Run this in the Supabase SQL Editor (clear any text selection first).

update projects
set published = false
where slug = 'skinveda';

insert into projects
  (slug, title, summary, status, github_repo, stack, featured, published, created_at)
values
  (
    'airsplit',
    'AirSplit',
    'An offline-first expense splitting app for trips and groups across Android and iOS, with voice entry, trip analytics, and smart settle-up.',
    'building',
    null,
    array['Kotlin Multiplatform', 'Compose Multiplatform', 'SQLDelight', 'Koin'],
    true,
    true,
    now()
  )
on conflict (slug) do update set
  title       = excluded.title,
  summary     = excluded.summary,
  status      = excluded.status,
  github_repo = excluded.github_repo,
  stack       = excluded.stack,
  featured    = excluded.featured,
  published   = excluded.published;
