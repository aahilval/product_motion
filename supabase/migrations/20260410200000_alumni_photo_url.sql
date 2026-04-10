-- Adds headshot URLs for the alumni directory (see src/data/portal.ts).
alter table public.alumni add column if not exists photo_url text;
