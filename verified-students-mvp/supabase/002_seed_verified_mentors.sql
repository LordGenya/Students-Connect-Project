-- Seed 10 verified/listed mentors for local testing

insert into public.profiles (id, role, full_name, email)
values
  ('11111111-1111-1111-1111-111111111111', 'mentor', 'Aarav Mehta', 'aarav@example.com'),
  ('22222222-2222-2222-2222-222222222222', 'mentor', 'Ishita Rao', 'ishita@example.com'),
  ('33333333-3333-3333-3333-333333333333', 'mentor', 'Rohan Kapoor', 'rohan@example.com'),
  ('44444444-4444-4444-4444-444444444444', 'mentor', 'Ananya Das', 'ananya@example.com'),
  ('55555555-5555-5555-5555-555555555555', 'mentor', 'Karan Arora', 'karan@example.com'),
  ('66666666-6666-6666-6666-666666666666', 'mentor', 'Neha Iyer', 'neha@example.com'),
  ('77777777-7777-7777-7777-777777777777', 'mentor', 'Yash Singh', 'yash@example.com'),
  ('88888888-8888-8888-8888-888888888888', 'mentor', 'Pooja Nair', 'pooja@example.com'),
  ('99999999-9999-9999-9999-999999999999', 'mentor', 'Aditya Jain', 'aditya@example.com'),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'mentor', 'Simran Kaur', 'simran@example.com')
on conflict (id) do update set
  full_name = excluded.full_name,
  email = excluded.email;

insert into public.mentors (
  id, slug, headline, bio, country, city, university, program, degree_level,
  field_of_study, years_abroad, languages, topics, part_time_job,
  price_20min, price_60min, booking_url, verification_status, verification_level, is_listed
)
values
  ('11111111-1111-1111-1111-111111111111', 'aarav-berlin-tu', 'TU Berlin Data Science Mentor', 'I help with Germany admits, blocked account planning, and first-month survival in Berlin.', 'Germany', 'Berlin', 'TU Berlin', 'MSc Data Science', 'masters', 'Data Science', 2, array['English','Hindi'], array['SOP review','Housing','Blocked account','Part-time jobs'], 'Research assistant', 799, 2499, 'https://calendly.com/example/aarav', 'verified', 2, true),
  ('22222222-2222-2222-2222-222222222222', 'ishita-toronto-uoft', 'UofT Business Analytics Mentor', 'From admit strategy to budgeting in Toronto, I focus on realistic planning and cost control.', 'Canada', 'Toronto', 'University of Toronto', 'MSc Business Analytics', 'masters', 'Business Analytics', 1, array['English','Hindi'], array['Scholarships','Budgeting','Housing','Internships'], 'Campus operations', 899, 2999, 'https://calendly.com/example/ishita', 'verified', 2, true),
  ('33333333-3333-3333-3333-333333333333', 'rohan-vancouver-ubc', 'UBC Computer Science Mentor', 'I guide students on application timing, TA opportunities, and internship-ready profiles in Canada.', 'Canada', 'Vancouver', 'University of British Columbia', 'MSc Computer Science', 'masters', 'Computer Science', 3, array['English','Hindi','Punjabi'], array['Application strategy','TA roles','Networking','Internships'], 'Teaching assistant', 999, 3299, 'https://calendly.com/example/rohan', 'verified', 2, true),
  ('44444444-4444-4444-4444-444444444444', 'ananya-london-kings', 'London Public Policy Mentor', 'I help with UK university selection, visa prep mindset, and adapting to London life.', 'United Kingdom', 'London', 'King''s College London', 'MSc Public Policy', 'masters', 'Public Policy', 2, array['English','Hindi'], array['University shortlisting','Visa prep','City adaptation','Academic writing'], 'Library assistant', 699, 2199, 'https://calendly.com/example/ananya', 'verified', 2, true),
  ('55555555-5555-5555-5555-555555555555', 'karan-munich-tum', 'TUM Robotics Mentor', 'I support students applying to engineering programs in Germany with practical prep checklists.', 'Germany', 'Munich', 'Technical University of Munich', 'MSc Robotics', 'masters', 'Robotics', 2, array['English','Hindi'], array['German universities','Course fit','Lab culture','Work student roles'], 'Werkstudent', 899, 2899, 'https://calendly.com/example/karan', 'verified', 2, true),
  ('66666666-6666-6666-6666-666666666666', 'neha-dublin-tcd', 'Trinity College Dublin Mentor', 'I help students break down scholarships, accommodation timelines, and settling in quickly.', 'Ireland', 'Dublin', 'Trinity College Dublin', 'MSc Finance', 'masters', 'Finance', 1, array['English','Hindi'], array['Scholarships','Housing','Cost planning','Networking'], 'Student ambassador', 749, 2399, 'https://calendly.com/example/neha', 'verified', 2, true),
  ('77777777-7777-7777-7777-777777777777', 'yash-sydney-unsw', 'UNSW Engineering Mentor', 'I cover Australia application deadlines, visa realities, and part-time work expectations.', 'Australia', 'Sydney', 'UNSW Sydney', 'MEng Electrical Engineering', 'masters', 'Electrical Engineering', 2, array['English','Hindi'], array['Visa prep','Deadlines','Part-time jobs','Housing'], 'Lab demonstrator', 849, 2699, 'https://calendly.com/example/yash', 'verified', 2, true),
  ('88888888-8888-8888-8888-888888888888', 'pooja-paris-hec', 'HEC Paris Management Mentor', 'For students targeting top business schools, I help with profile narrative and interview prep.', 'France', 'Paris', 'HEC Paris', 'MSc Management', 'masters', 'Management', 2, array['English','Hindi','French'], array['Profile building','Interview prep','Scholarships','Campus adaptation'], 'Program assistant', 999, 3499, 'https://calendly.com/example/pooja', 'verified', 2, true),
  ('99999999-9999-9999-9999-999999999999', 'aditya-manchester-uom', 'University of Manchester Mentor', 'I support students with UK applications, budgeting templates, and first-semester planning.', 'United Kingdom', 'Manchester', 'University of Manchester', 'MSc Data Analytics', 'masters', 'Data Analytics', 1, array['English','Hindi'], array['SOP review','Budget planning','Housing','Career prep'], 'Peer mentor', 699, 2299, 'https://calendly.com/example/aditya', 'verified', 2, true),
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'simran-ottawa-carleton', 'Carleton Policy & International Affairs Mentor', 'I help with policy-school applications, statement structure, and practical transition planning.', 'Canada', 'Ottawa', 'Carleton University', 'MA International Affairs', 'masters', 'International Affairs', 2, array['English','Hindi','Punjabi'], array['Statement writing','Policy programs','Transition planning','Career mapping'], 'Research assistant', 749, 2499, 'https://calendly.com/example/simran', 'verified', 2, true)
on conflict (id) do update set
  slug = excluded.slug,
  headline = excluded.headline,
  bio = excluded.bio,
  country = excluded.country,
  city = excluded.city,
  university = excluded.university,
  program = excluded.program,
  degree_level = excluded.degree_level,
  field_of_study = excluded.field_of_study,
  years_abroad = excluded.years_abroad,
  languages = excluded.languages,
  topics = excluded.topics,
  part_time_job = excluded.part_time_job,
  price_20min = excluded.price_20min,
  price_60min = excluded.price_60min,
  booking_url = excluded.booking_url,
  verification_status = excluded.verification_status,
  verification_level = excluded.verification_level,
  is_listed = excluded.is_listed,
  updated_at = now();
