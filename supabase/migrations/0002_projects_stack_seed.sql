-- 0002: add a `stack` column to projects and seed the initial projects.
-- Run this in the Supabase SQL Editor (clear any text selection first).
-- The projects table, its RLS policies, and GRANTs already exist from 0001.

-- Tech stack per project (not in the original schema).
alter table projects
  add column if not exists stack text[] not null default '{}';

-- Seed / upsert projects. published = true so the public (anon) role can read
-- them under the "public read" RLS policy. created_at controls list order
-- (newest first on the site).
insert into projects
  (slug, title, summary, status, github_repo, stack, featured, published, created_at)
values
  ('skinveda', 'SkinVeda',
   'A native Android AI app that uses CameraX and computer vision to analyze skin conditions and suggest personalized Ayurvedic skincare through an AI chatbot, with scheduling and timelapse progress tracking.',
   'building', null,
   array['Kotlin', 'CameraX', 'Computer Vision', 'Firebase'],
   true, true, '2025-10-01'),
  ('protein-tracker', 'Protein tracker',
   'A free Android app that estimates protein from a photo of your meal or a scan of its label, with the model running on the phone.',
   'building', null,
   array['Kotlin', 'Jetpack Compose', 'On-device ML'],
   true, true, '2025-08-01'),
  ('pranshugupta-in', 'This website',
   'My portfolio and lab notebook. I update it from an Android app I''m building alongside it.',
   'building', 'iampranshu2003/pranshugupta-in',
   array['Next.js', 'Supabase', 'Kotlin'],
   false, true, '2025-06-01')
on conflict (slug) do update set
  title       = excluded.title,
  summary     = excluded.summary,
  status      = excluded.status,
  github_repo = excluded.github_repo,
  stack       = excluded.stack,
  featured    = excluded.featured,
  published   = excluded.published;
