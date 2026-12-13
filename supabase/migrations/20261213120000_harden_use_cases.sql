-- Hardening after review of the init schema.
--  1. Nobody (managers included) can change the author (user_id) of a use case.
--  2. An employee can edit the content of their own use case only while its status is 'Idea'.
--     After a manager moves it on, title/problem/tool/department/hours are locked,
--     so approved hours cannot be changed to inflate the dashboard.
--  3. is_manager() is not callable by anonymous users; guard functions get a fixed search_path.
-- Run in the Supabase SQL editor, then commit. Do not edit the init migration.

create or replace function public.guard_use_case_changes()
returns trigger
language plpgsql
set search_path = public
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
    -- the author never changes, for anyone
    if new.user_id is distinct from old.user_id then
      raise exception 'You cannot change the author of a use case';
    end if;

    if old.user_id = auth.uid() and not public.is_manager() then
      -- employee on their own row
      if new.status is distinct from old.status
         or new.manager_comment is distinct from old.manager_comment then
        raise exception 'Only a manager can change status or manager comment';
      end if;
      if old.status <> 'Idea'
         and (new.title is distinct from old.title
              or new.problem is distinct from old.problem
              or new.ai_tool is distinct from old.ai_tool
              or new.department_id is distinct from old.department_id
              or new.hours_saved_per_week is distinct from old.hours_saved_per_week) then
        raise exception 'This use case can no longer be edited because its status is %', old.status;
      end if;
    elsif public.is_manager() and old.user_id <> auth.uid() then
      -- manager on someone else's row: only status and manager_comment
      if new.title is distinct from old.title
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

alter function public.guard_profile_changes() set search_path = public;

-- Only logged-in users need is_manager() (policies and triggers call it as the user).
revoke execute on function public.is_manager() from public, anon;
grant execute on function public.is_manager() to authenticated;
