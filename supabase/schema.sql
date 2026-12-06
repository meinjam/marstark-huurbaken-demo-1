-- Optional Supabase schema for storing Huurbaken valuation leads
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  locale text not null default 'nl',
  property_type text not null,
  units integer not null check (units >= 1),
  rented_status text not null,
  street text not null,
  postcode text not null,
  city text not null,
  expected_value text,
  name text not null,
  email text not null,
  phone text not null,
  preferred_time text not null,
  message text,
  consent boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.leads enable row level security;
