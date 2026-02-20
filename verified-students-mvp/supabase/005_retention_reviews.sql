-- Retention + review support fields

alter table public.bookings add column if not exists completed_at timestamptz;
alter table public.bookings add column if not exists review_requested_at timestamptz;
alter table public.bookings add column if not exists parent_summary_text text;

-- Helpful indexes
create index if not exists idx_bookings_mentor_status on public.bookings(mentor_id, status);
create index if not exists idx_reviews_booking on public.reviews(booking_id);
