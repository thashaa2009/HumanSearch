-- Run this ONCE in Supabase SQL Editor after the original schema.
-- Adds the fields used by the real My Profile page.

alter table public.profiles
  add column if not exists bio text,
  add column if not exists location text,
  add column if not exists skills text;

-- The existing owner-only UPDATE policy already protects these fields.
