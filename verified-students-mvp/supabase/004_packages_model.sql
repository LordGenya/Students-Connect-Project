-- Package model expansion: from time-only calls to outcome packages

create table if not exists public.mentor_packages (
  id uuid primary key default gen_random_uuid(),
  mentor_id uuid not null references public.mentors(id) on delete cascade,
  code text not null check (code in ('intro_20','deep_dive_60','profile_rescue','parent_assurance')),
  title text not null,
  description text,
  duration_minutes int not null,
  price_inr int not null,
  deliverables text[] not null default '{}',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (mentor_id, code)
);

alter table public.mentor_packages enable row level security;

drop policy if exists "public can read active mentor packages" on public.mentor_packages;
create policy "public can read active mentor packages" on public.mentor_packages
for select using (is_active = true);

drop policy if exists "mentor manages own packages" on public.mentor_packages;
create policy "mentor manages own packages" on public.mentor_packages
for all using (mentor_id = auth.uid()) with check (mentor_id = auth.uid());

drop policy if exists "admin full access packages" on public.mentor_packages;
create policy "admin full access packages" on public.mentor_packages
for all using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));

-- bookings compatibility extension
alter table public.bookings add column if not exists package_id uuid references public.mentor_packages(id) on delete set null;
alter table public.bookings add column if not exists package_code text;
alter table public.bookings add column if not exists package_name text;
alter table public.bookings add column if not exists duration_minutes int;

alter table public.bookings alter column call_type drop not null;
alter table public.bookings drop constraint if exists bookings_call_type_check;

-- seed 4 packages for all verified/listed mentors
insert into public.mentor_packages (mentor_id, code, title, description, duration_minutes, price_inr, deliverables, is_active)
select
  m.id,
  p.code,
  p.title,
  p.description,
  p.duration_minutes,
  case
    when p.code = 'intro_20' then coalesce(m.price_20min, 799)
    when p.code = 'deep_dive_60' then coalesce(m.price_60min, 2499)
    when p.code = 'profile_rescue' then greatest(coalesce(m.price_60min, 2499), 2999)
    when p.code = 'parent_assurance' then greatest(coalesce(m.price_20min, 799), 1199)
  end,
  p.deliverables,
  true
from public.mentors m
cross join (
  values
    ('intro_20', '20-min Intro', 'Quick clarity call for immediate decisions.', 20, array['Immediate next-step plan']::text[]),
    ('deep_dive_60', '60-min Deep Dive', 'Comprehensive strategy call for profile, budget, and plan.', 60, array['Personalized strategy roadmap', 'Q&A and action list']::text[]),
    ('profile_rescue', 'Profile Rescue Pack', 'Outcome package for SOP/CV/profile positioning.', 75, array['SOP feedback', 'CV review', 'University shortlist sanity check']::text[]),
    ('parent_assurance', 'Parent Assurance Call', 'Joint parent-student confidence call in simple terms.', 40, array['Parent-friendly explanation', 'Cost and risk walkthrough', 'Practical next steps']::text[])
) as p(code, title, description, duration_minutes, deliverables)
where m.is_listed = true and m.verification_status = 'verified'
on conflict (mentor_id, code) do update
set
  title = excluded.title,
  description = excluded.description,
  duration_minutes = excluded.duration_minutes,
  price_inr = excluded.price_inr,
  deliverables = excluded.deliverables,
  is_active = excluded.is_active,
  updated_at = now();
