-- ============================================================================
-- CHAI & CHECKMATE — Supabase Database Setup
-- Run this entire script ONCE in: Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

-- 1. Club Accounts & Roles Table (5 Tiers)
create table if not exists public.cc_users (
  id text primary key,
  email text unique not null,
  display_name text not null,
  role text not null default 'member'
    check (role in ('co-founder', 'senior-moderator', 'moderator', 'collaborator', 'member')),
  salt text not null,
  password_hash text not null,
  verified boolean not null default true,
  city text not null default 'Pakistan',
  bio text not null default '',
  chess_com jsonb not null default '{}'::jsonb,
  completed_lessons jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- 2. Shared Club Data Store (rankings, tournaments, podium, puzzles, courses)
create table if not exists public.cc_store (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 3. Enable Row Level Security (RLS)
alter table public.cc_users enable row level security;
alter table public.cc_store enable row level security;

-- 4. Grant API access explicitly to anon & authenticated roles
grant select, insert, update, delete on table public.cc_users to anon, authenticated;
grant select, insert, update, delete on table public.cc_store to anon, authenticated;

-- 5. RLS Policies (drop first so script is safe to re-run)
drop policy if exists "cc_users_all_access" on public.cc_users;
create policy "cc_users_all_access"
  on public.cc_users
  for all
  to anon, authenticated
  using (true)
  with check (true);

drop policy if exists "cc_store_all_access" on public.cc_store;
create policy "cc_store_all_access"
  on public.cc_store
  for all
  to anon, authenticated
  using (true)
  with check (true);

-- 6. Seed the 2 Official Co-Founder Accounts (salted SHA-256 hashes only)
insert into public.cc_users (id, email, display_name, role, salt, password_hash, verified, city, bio, chess_com, completed_lessons)
values
  (
    'cf-1',
    'mhuzaifa.farooq@outlook.com',
    'Co-Founder (Huzaifa)',
    'co-founder',
    'ddf761aff691317074822e45a141beac',
    '10f0d9cc3a93687e194734f3b37ff2b77271a5fc334e86c02a5105314fdf4e08',
    true,
    'Pakistan',
    'Co-Founder of Chai & Checkmate — Pakistani Chess Club.',
    '{}'::jsonb,
    '{}'::jsonb
  ),
  (
    'cf-2',
    'popcornbutterfly27@gmail.com',
    'Co-Founder',
    'co-founder',
    '7cf75b07f06e3998a283c8b18d3f3ca8',
    'caea30f684422878f4537afe4524f6912218f60319699cc10111c4d7ae75d4ee',
    true,
    'Pakistan',
    'Co-Founder of Chai & Checkmate — Pakistani Chess Club.',
    '{}'::jsonb,
    '{}'::jsonb
  )
on conflict (email) do nothing;

-- 7. Seed initial empty shared club state row
insert into public.cc_store (key, value)
values ('club_state', '{}'::jsonb)
on conflict (key) do nothing;
