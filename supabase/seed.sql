-- Sample data: 3 fake employees and 12 use cases across 5 departments.
-- Run ONCE in the Supabase SQL editor AFTER the migration.
-- The fake users have no password, so nobody can log in as them.
-- (Not part of the migrations folder on purpose.)

do $$
declare
  u1 uuid := gen_random_uuid();
  u2 uuid := gen_random_uuid();
  u3 uuid := gen_random_uuid();
  d_sales uuid := (select id from public.departments where name = 'Sales');
  d_mkt   uuid := (select id from public.departments where name = 'Marketing');
  d_fin   uuid := (select id from public.departments where name = 'Finance');
  d_hr    uuid := (select id from public.departments where name = 'HR');
  d_it    uuid := (select id from public.departments where name = 'IT');
begin
  insert into auth.users
    (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
     raw_app_meta_data, raw_user_meta_data, created_at, updated_at)
  values
    ('00000000-0000-0000-0000-000000000000', u1, 'authenticated', 'authenticated',
     'ana.sample@example.com', '', now(),
     '{"provider":"email","providers":["email"]}', '{"full_name":"Ana Petrova"}', now(), now()),
    ('00000000-0000-0000-0000-000000000000', u2, 'authenticated', 'authenticated',
     'marko.sample@example.com', '', now(),
     '{"provider":"email","providers":["email"]}', '{"full_name":"Marko Ilievski"}', now(), now()),
    ('00000000-0000-0000-0000-000000000000', u3, 'authenticated', 'authenticated',
     'elena.sample@example.com', '', now(),
     '{"provider":"email","providers":["email"]}', '{"full_name":"Elena Trajkovska"}', now(), now());
  -- the on_auth_user_created trigger creates the matching profiles rows

  insert into public.use_cases
    (user_id, title, problem, ai_tool, department_id, hours_saved_per_week, status, manager_comment)
  values
    (u1, 'Draft sales follow-up emails', 'Writing personalised follow-ups after every client call took a long time.', 'ChatGPT', d_sales, 3, 'In use', 'Great result, roll out to the whole team.'),
    (u1, 'Summarise call transcripts', 'Reading long call recordings to extract action items.', 'Claude', d_sales, 2.5, 'In use', null),
    (u1, 'Lead scoring suggestions', 'Prioritising leads by hand is slow and inconsistent.', 'Gemini', d_sales, 1, 'Testing', 'Check accuracy on 50 leads first.'),
    (u2, 'Blog post first drafts', 'Producing the first draft of weekly blog posts.', 'Claude', d_mkt, 4, 'In use', null),
    (u2, 'Social media caption ideas', 'Coming up with captions for each campaign post.', 'ChatGPT', d_mkt, 1.5, 'Idea', null),
    (u2, 'Ad copy A/B variants', 'Writing multiple ad variants for testing.', 'Copilot', d_mkt, 2, 'Testing', null),
    (u3, 'Explain monthly variances', 'Writing commentary for the monthly finance report.', 'Copilot', d_fin, 3.5, 'In use', 'Always verify the numbers manually.'),
    (u3, 'Invoice data extraction', 'Typing invoice details into the accounting system.', 'Gemini', d_fin, 5, 'Rejected', 'Too many errors, not reliable yet.'),
    (u1, 'Job description drafting', 'Creating job descriptions for new roles from scratch.', 'ChatGPT', d_hr, 1, 'In use', null),
    (u3, 'Interview question sets', 'Preparing structured interview questions per role.', 'Claude', d_hr, 1.5, 'Idea', null),
    (u2, 'Code review helper', 'Reviewing small pull requests takes developer time.', 'Copilot', d_it, 6, 'In use', 'Approved for all repos.'),
    (u3, 'Write internal how-to docs', 'IT how-to articles were always out of date.', 'Other', d_it, 2, 'Testing', null);
end $$;
