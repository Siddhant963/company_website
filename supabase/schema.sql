-- Run this once in Supabase → SQL Editor.

create extension if not exists pgcrypto;

create table if not exists contacts (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  company text,
  email text not null,
  phone text,
  service text,
  budget text,
  message text,
  status text not null default 'new',
  ip text, country text, region text, city text
);

create table if not exists applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text not null,
  position text not null,
  cover_note text,
  resume_path text,
  resume_name text,
  status text not null default 'new',
  ip text, country text, region text, city text
);

create table if not exists visits (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  visitor_id text not null,
  path text not null,
  referrer text,
  ip text, country text, region text, city text,
  device text,
  user_agent text
);

create index if not exists visits_created_idx on visits (created_at desc);
create index if not exists contacts_created_idx on contacts (created_at desc);
create index if not exists applications_created_idx on applications (created_at desc);

-- Lock everything down: only the server (service-role key) can touch these.
alter table contacts enable row level security;
alter table applications enable row level security;
alter table visits enable row level security;

-- Private bucket for resumes
insert into storage.buckets (id, name, public)
values ('resumes', 'resumes', false)
on conflict (id) do nothing;

-- Let the server (service_role) read/write the tables. Run this if you see
-- "permission denied for table ..." errors.
grant usage on schema public to service_role;
grant all on table public.contacts, public.applications, public.visits to service_role;
grant usage, select on all sequences in schema public to service_role;
