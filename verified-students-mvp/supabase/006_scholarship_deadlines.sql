-- Scholarship deadline notifier foundation

create table if not exists public.scholarship_deadlines (
  id uuid primary key default gen_random_uuid(),
  country text not null,
  scholarship_name text not null,
  intake text,
  deadline_date date not null,
  notes text,
  source_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.scholarship_deadlines enable row level security;

drop policy if exists "public read active scholarship deadlines" on public.scholarship_deadlines;
create policy "public read active scholarship deadlines" on public.scholarship_deadlines
for select using (is_active = true);

drop policy if exists "admin full access scholarship deadlines" on public.scholarship_deadlines;
create policy "admin full access scholarship deadlines" on public.scholarship_deadlines
for all using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));

insert into public.scholarship_deadlines (country, scholarship_name, intake, deadline_date, notes, source_url, is_active)
values
  ('Germany', 'DAAD Development-Related Postgraduate Courses', 'Winter 2026', current_date + interval '18 days', 'Early prep strongly recommended.', 'https://www.daad.de/en/', true),
  ('United Kingdom', 'Chevening Scholarships', 'Fall 2026', current_date + interval '42 days', 'Requires leadership-focused essays.', 'https://www.chevening.org/', true),
  ('Canada', 'Vanier Canada Graduate Scholarships', 'Fall 2026', current_date + interval '27 days', 'Institution nomination needed.', 'https://vanier.gc.ca/', true),
  ('Ireland', 'Government of Ireland International Education Scholarship', 'Fall 2026', current_date + interval '12 days', 'Strong academic profile needed.', 'https://hea.ie/', true),
  ('Australia', 'Australia Awards Scholarships', 'Fall 2026', current_date + interval '35 days', 'Country-specific guidelines apply.', 'https://www.australiaawards.gov.au/', true)
on conflict do nothing;
