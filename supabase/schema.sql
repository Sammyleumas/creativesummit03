-- Creative Summit 3.0 — Supabase / PostgreSQL Schema
-- Optional migration file when connecting an external PostgreSQL / Supabase database.

create extension if not exists "pgcrypto";

do $$ begin
  create type application_status as enum ('Pending', 'Reviewing', 'Accepted', 'Rejected');
exception
  when duplicate_object then null;
end $$;

create table if not exists public.volunteer_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(trim(full_name)) >= 2 and char_length(full_name) <= 120),
  phone_number text not null check (char_length(trim(phone_number)) >= 7 and char_length(phone_number) <= 25),
  first_choice_team text not null check (first_choice_team in (
    'Media/Publicity Team',
    'Community Management Team',
    'Partnership Relationship Team',
    'Logistics and Operations Team'
  )),
  second_choice_team text not null check (second_choice_team in (
    'Media/Publicity Team',
    'Community Management Team',
    'Partnership Relationship Team',
    'Logistics and Operations Team'
  )),
  has_prior_experience boolean not null default false,
  previous_experience text not null default '' check (char_length(previous_experience) <= 1500),
  application_status application_status not null default 'Pending',
  source text not null default 'web' check (source in ('whatsapp_cloud_api', 'web')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.interest_registrations (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(trim(full_name)) >= 2),
  email text not null,
  phone_number text not null,
  preferred_track text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  subject text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.whatsapp_sessions (
  phone_number text primary key,
  step text not null default 'full_name',
  draft jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Enable Row Level Security so volunteer data is never exposed publicly.
alter table public.volunteer_applications enable row level security;
alter table public.interest_registrations enable row level security;
alter table public.contact_messages enable row level security;
alter table public.whatsapp_sessions enable row level security;

-- Authorised organiser policies (using authenticated Supabase Auth users)
create policy "Organisers can read volunteer applications"
  on public.volunteer_applications
  for select
  to authenticated
  using (true);

create policy "Organisers can update volunteer applications"
  on public.volunteer_applications
  for update
  to authenticated
  using (true)
  with check (true);
