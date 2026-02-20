-- Demo mode seed: bookings + reviews so UI feels alive

-- Ensure there are sample bookings on seeded mentors
insert into public.bookings (
  id,
  mentor_id,
  applicant_name,
  applicant_email,
  call_type,
  package_code,
  package_name,
  duration_minutes,
  amount,
  currency,
  status,
  completed_at,
  review_requested_at,
  created_at
)
values
  ('b1000000-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', 'Riya Sharma', 'riya.demo@example.com', '60min', 'profile_rescue', 'Profile Rescue Pack', 75, 3199, 'INR', 'completed', now() - interval '2 days', now() - interval '2 days', now() - interval '4 days'),
  ('b1000000-0000-0000-0000-000000000002', '22222222-2222-2222-2222-222222222222', 'Aman Verma', 'aman.demo@example.com', '20min', 'intro_20', '20-min Intro', 20, 899, 'INR', 'completed', now() - interval '1 days', now() - interval '1 days', now() - interval '3 days'),
  ('b1000000-0000-0000-0000-000000000003', '33333333-3333-3333-3333-333333333333', 'Sneha Gupta', 'sneha.demo@example.com', '60min', 'deep_dive_60', '60-min Deep Dive', 60, 3299, 'INR', 'confirmed', null, null, now() - interval '2 days'),
  ('b1000000-0000-0000-0000-000000000004', '44444444-4444-4444-4444-444444444444', 'Karthik R', 'karthik.demo@example.com', '20min', 'parent_assurance', 'Parent Assurance Call', 40, 1299, 'INR', 'completed', now() - interval '3 days', now() - interval '3 days', now() - interval '5 days'),
  ('b1000000-0000-0000-0000-000000000005', '55555555-5555-5555-5555-555555555555', 'Megha Jain', 'megha.demo@example.com', '20min', 'intro_20', '20-min Intro', 20, 899, 'INR', 'pending_payment', null, null, now() - interval '6 hours')
on conflict (id) do nothing;

-- Seed public reviews tied to completed/confirmed bookings
insert into public.reviews (id, booking_id, mentor_id, rating, comment, created_at)
values
  ('a1000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', 5, 'Super practical. Helped me fix my SOP and shortlist in one session.', now() - interval '1 day'),
  ('a1000000-0000-0000-0000-000000000002', 'b1000000-0000-0000-0000-000000000002', '22222222-2222-2222-2222-222222222222', 5, 'Very clear budget breakdown for Canada. Exactly what I needed.', now() - interval '20 hours'),
  ('a1000000-0000-0000-0000-000000000003', 'b1000000-0000-0000-0000-000000000004', '44444444-4444-4444-4444-444444444444', 4, 'Parent call was useful and reassuring. Good structure.', now() - interval '12 hours'),
  ('a1000000-0000-0000-0000-000000000004', 'b1000000-0000-0000-0000-000000000003', '33333333-3333-3333-3333-333333333333', 5, 'Actionable internship advice and profile improvements.', now() - interval '8 hours')
on conflict (id) do nothing;
