-- Promote the demo manager. Run in the Supabase SQL editor (NOT from the app).
-- Step 1: sign up in the running app (or Authentication > Users > Add user)
--         with the demo manager email and password.
-- Step 2: change the email below if you used a different one, then run this.

update public.profiles
set role = 'manager',
    full_name = 'Demo Manager'
where id = (select id from auth.users where email = 'manager@demo.com');

-- Check the result (should show role = manager):
select p.id, p.full_name, p.role, u.email
from public.profiles p
join auth.users u on u.id = p.id
where u.email = 'manager@demo.com';
