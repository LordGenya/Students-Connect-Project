-- Set initial admin profile
insert into public.profiles (id, role, full_name, email)
values (
  '38a90aab-a8d1-4651-8273-51eb46af1d83',
  'admin',
  'Yevgen Sekretaryuk',
  'yesekret1@gmail.com'
)
on conflict (id) do update set
  role = excluded.role,
  full_name = excluded.full_name,
  email = excluded.email;
