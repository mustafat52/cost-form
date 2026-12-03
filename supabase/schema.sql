-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run.
-- Three separate tables, so the person writing product details and the
-- person writing production stages never overwrite each other.

create table if not exists costing_answers (
  id text primary key,
  data jsonb not null default '{}'::jsonb,
  updated_by text,
  updated_at timestamptz not null default now()
);

create table if not exists costing_products (
  name text primary key,              -- product name, e.g. "Normal 3 track sliding window"
  data jsonb not null default '{}'::jsonb,
  updated_by text,
  updated_at timestamptz not null default now()
);

create table if not exists production_stages (
  name text primary key,              -- same product name
  data jsonb not null default '[]'::jsonb,   -- ordered list of stage names
  updated_by text,
  updated_at timestamptz not null default now()
);

-- Lock the tables: only the server (service role key) can read or write.
alter table costing_answers enable row level security;
alter table costing_products enable row level security;
alter table production_stages enable row level security;
-- (no policies on purpose: the browser never talks to the database directly)
