-- AI Use-Case Tracker: schema, triggers and Row Level Security.
-- Run once in the Supabase SQL editor (and keep this file in the repo).

-- =====================================================================
-- TABLES
-- =====================================================================
create table public.departments (
  id   uuid primary key default gen_random_uuid(),
  name text not null unique
);

create table public.profiles (
  id            uuid primary key references auth.users (id) on delete cascade,
  full_name     text not null default '',
  department_id uuid references public.departments (id) on delete set null,
  role          text not null default 'employee' check (role in ('employee', 'manager')),
  created_at    timestamptz not null default now()
);

create table public.use_cases (
  id                   uuid primary key default gen_random_uuid(),
  user_id              uuid not null references public.profiles (id) on delete cascade,
  title                text not null check (length(trim(title)) > 0),
  problem              text not null check (length(trim(problem)) > 0),
  ai_tool              text not null check (ai_tool in ('ChatGPT', 'Claude', 'Copilot', 'Gemini', 'Other')),
  department_id        uuid not null references public.departments (id),
  hours_saved_per_week numeric not null default 0 check (hours_saved_per_week >= 0),
  status               text not null default 'Idea' check (status in ('Idea', 'Testing', 'In use', 'Rejected')),
  manager_comment      text,
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now()
);

create index use_cases_user_id_idx on public.use_cases (user_id);
create index use_cases_status_idx on public.use_cases (status);
create index use_cases_department_id_idx on public.use_cases (department_id);

-- Starter departments
insert into public.departments (name) values
  ('Sales'), ('Marketing'), ('Finance'), ('HR'), ('IT')
on conflict (name) do nothing;

-- =====================================================================
-- HELPER: is the current user a manager?
-- SECURITY DEFINER so it can read profiles without triggering RLS recursion.
-- =====================================================================
create or replace function public.is_manager()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'manager'
  );
$$;

-- =====================================================================
-- TRIGGER: create a profile for every new sign-up (role is ALWAYS employee)
-- =====================================================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''), 'employee');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- =====================================================================
-- TRIGGER: users cannot change their own role (or id) on profiles.
-- When auth.uid() is null (SQL editor / dashboard) the change is allowed,
-- which is how you promote the demo manager by hand.
-- =====================================================================
create or replace function public.guard_profile_changes()
returns trigger
language plpgsql
as $$
begin
  if auth.uid() is not null then
    if new.role is distinct from old.role then
      raise exception 'You are not allowed to change the role';
    end if;
    if new.id is distinct from old.id then
      raise exception 'You are not allowed to change the id';
    end if;
  end if;
  return new;
end;
$$;

create trigger guard_profile_changes
  before update on public.profiles
  for each row execute function public.guard_profile_changes();

-- =====================================================================
-- TRIGGER: column-level rules for use_cases (RLS is per row, not per column)
--  - new rows from the API always start as Idea with no manager comment
--  - an employee cannot change status / manager_comment / user_id
--  - a manager editing someone else's row can only change status / manager_comment
--  - updated_at is set on every change
-- auth.uid() is null in the SQL editor, so seeding and admin fixes still work.
-- =====================================================================
create or replace function public.guard_use_case_changes()
returns trigger
language plpgsql
as $$
begin
  if tg_op = 'INSERT' then
    if auth.uid() is not null then
      new.status := 'Idea';
      new.manager_comment := null;
    end if;
    return new;
  end if;

  -- UPDATE
  if auth.uid() is not null then
    if old.user_id = auth.uid() and not public.is_manager() then
      if new.status is distinct from old.status
         or new.manager_comment is distinct from old.manager_comment then
        raise exception 'Only a manager can change status or manager comment';
      end if;
      if new.user_id is distinct from old.user_id then
        raise exception 'You cannot change the author of a use case';
      end if;
    elsif public.is_manager() and old.user_id <> auth.uid() then
      if new.user_id is distinct from old.user_id
         or new.title is distinct from old.title
         or new.problem is distinct from old.problem
         or new.ai_tool is distinct from old.ai_tool
         or new.department_id is distinct from old.department_id
         or new.hours_saved_per_week is distinct from old.hours_saved_per_week then
        raise exception 'Managers can only change status and manager comment of other users'' use cases';
      end if;
    end if;
  end if;

  new.updated_at := now();
  return new;
end;
$$;

create trigger guard_use_case_changes
  before insert or update on public.use_cases
  for each row execute function public.guard_use_case_changes();

-- =====================================================================
-- ROW LEVEL SECURITY
-- =====================================================================
alter table public.departments enable row level security;
alter table public.profiles    enable row level security;
alter table public.use_cases   enable row level security;

-- departments: every logged-in user can read
create policy "departments readable by logged-in users"
  on public.departments for select
  to authenticated
  using (true);

-- profiles: read your own; managers read all (needed for author names)
create policy "profiles select own or manager"
  on public.profiles for select
  to authenticated
  using (id = auth.uid() or public.is_manager());

-- profiles: update only your own row (role is protected by the trigger above)
create policy "profiles update own"
  on public.profiles for update
  to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());
-- No insert/delete policies: profiles are created by the trigger only.

-- use_cases: read own, managers read all
create policy "use_cases select own or manager"
  on public.use_cases for select
  to authenticated
  using (user_id = auth.uid() or public.is_manager());

-- use_cases: create only as yourself
create policy "use_cases insert own"
  on public.use_cases for insert
  to authenticated
  with check (user_id = auth.uid());

-- use_cases: update own, or any if manager (column rules enforced by trigger)
create policy "use_cases update own or manager"
  on public.use_cases for update
  to authenticated
  using (user_id = auth.uid() or public.is_manager())
  with check (user_id = auth.uid() or public.is_manager());

-- use_cases: delete only your own
create policy "use_cases delete own"
  on public.use_cases for delete
  to authenticated
  using (user_id = auth.uid());
