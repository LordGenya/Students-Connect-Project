-- Verified Students Abroad MVP schema (Supabase)

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key,
  role text not null check (role in ('mentor','admin')),
  full_name text,
  email text,
  created_at timestamptz not null default now()
);

create table if not exists public.mentors (
  id uuid primary key references public.profiles(id) on delete cascade,
  slug text unique not null,
  headline text,
  bio text,
  country text,
  city text,
  university text,
  program text,
  degree_level text check (degree_level in ('bachelors','masters','language_school','other')),
  field_of_study text,
  years_abroad int,
  languages text[],
  topics text[],
  part_time_job text,
  price_20min int,
  price_60min int,
  booking_url text,
  verification_status text not null default 'draft' check (verification_status in ('draft','pending','verified','rejected')),
  verification_level int not null default 0,
  is_listed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.mentor_verification_documents (
  id uuid primary key default gen_random_uuid(),
  mentor_id uuid not null references public.mentors(id) on delete cascade,
  doc_type text,
  storage_path text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  mentor_id uuid not null references public.mentors(id) on delete restrict,
  applicant_name text not null,
  applicant_email text not null,
  call_type text not null check (call_type in ('20min','60min')),
  amount int not null,
  currency text not null default 'INR',
  status text not null default 'pending_payment' check (status in ('pending_payment','confirmed','completed','cancelled','refunded','no_show')),
  scheduled_at timestamptz,
  notes text,
  stripe_checkout_session_id text,
  stripe_payment_intent_id text,
  created_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  mentor_id uuid not null references public.mentors(id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now()
);

create table if not exists public.admin_actions (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid not null references public.profiles(id) on delete cascade,
  mentor_id uuid references public.mentors(id) on delete set null,
  action text not null check (action in ('approved','rejected')),
  reason text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.mentors enable row level security;
alter table public.mentor_verification_documents enable row level security;
alter table public.bookings enable row level security;
alter table public.reviews enable row level security;
alter table public.admin_actions enable row level security;

-- helpers
create or replace function public.is_admin(uid uuid)
returns boolean
language sql
stable
as $$
  select exists (
    select 1 from public.profiles p where p.id = uid and p.role = 'admin'
  );
$$;

-- profiles policies
drop policy if exists "profiles self read" on public.profiles;
create policy "profiles self read" on public.profiles
for select using (id = auth.uid());

drop policy if exists "profiles self upsert" on public.profiles;
create policy "profiles self upsert" on public.profiles
for insert with check (id = auth.uid());

drop policy if exists "profiles self update" on public.profiles;
create policy "profiles self update" on public.profiles
for update using (id = auth.uid()) with check (id = auth.uid());

-- mentors policies
drop policy if exists "public sees listed verified mentors" on public.mentors;
create policy "public sees listed verified mentors" on public.mentors
for select using (is_listed = true and verification_status = 'verified');

drop policy if exists "mentor manages own mentor row" on public.mentors;
create policy "mentor manages own mentor row" on public.mentors
for all using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists "admin full access mentors" on public.mentors;
create policy "admin full access mentors" on public.mentors
for all using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));

-- verification docs policies
drop policy if exists "mentor inserts own docs" on public.mentor_verification_documents;
create policy "mentor inserts own docs" on public.mentor_verification_documents
for insert with check (mentor_id = auth.uid());

drop policy if exists "mentor reads own docs" on public.mentor_verification_documents;
create policy "mentor reads own docs" on public.mentor_verification_documents
for select using (mentor_id = auth.uid());

drop policy if exists "admin reads all docs" on public.mentor_verification_documents;
create policy "admin reads all docs" on public.mentor_verification_documents
for select using (public.is_admin(auth.uid()));

-- bookings policies
drop policy if exists "public create booking" on public.bookings;
create policy "public create booking" on public.bookings
for insert with check (true);

drop policy if exists "mentor reads own bookings" on public.bookings;
create policy "mentor reads own bookings" on public.bookings
for select using (mentor_id = auth.uid());

drop policy if exists "admin reads all bookings" on public.bookings;
create policy "admin reads all bookings" on public.bookings
for select using (public.is_admin(auth.uid()));

-- reviews policies
drop policy if exists "public read reviews" on public.reviews;
create policy "public read reviews" on public.reviews
for select using (true);

drop policy if exists "public write reviews" on public.reviews;
create policy "public write reviews" on public.reviews
for insert with check (true);

-- admin actions policies
drop policy if exists "admin full access actions" on public.admin_actions;
create policy "admin full access actions" on public.admin_actions
for all using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));

-- storage bucket note:
-- create private bucket verification_docs in Supabase dashboard.
