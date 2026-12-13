# Database and security

Source of truth: `supabase/migrations/`. The database must be rebuildable from that folder.
Table and column names come from the spec. Keep them exactly.

## Tables

### departments
| Column | Type | Notes |
|---|---|---|
| id | uuid | primary key |
| name | text | unique; Sales, Marketing, Finance, HR, IT |

### profiles
| Column | Type | Notes |
|---|---|---|
| id | uuid | primary key, references auth.users |
| full_name | text | entered at sign-up |
| department_id | uuid | references departments |
| role | text | `employee` or `manager`, default `employee` |
| created_at | timestamptz | default now() |

### use_cases
| Column | Type | Notes |
|---|---|---|
| id | uuid | primary key |
| user_id | uuid | references profiles, the author |
| title | text | required |
| problem | text | required |
| ai_tool | text | ChatGPT, Claude, Copilot, Gemini or Other |
| department_id | uuid | references departments |
| hours_saved_per_week | numeric | 0 or more |
| status | text | Idea (default), Testing, In use, Rejected |
| manager_comment | text | optional, written by the manager |
| created_at | timestamptz | default now() |
| updated_at | timestamptz | updated on every change |

## Security rules and how each one is enforced

| Rule | Enforced by |
|---|---|
| RLS on every table | `alter table ... enable row level security` |
| Employees read/create/edit/delete only their own use cases | policies on `use_cases` using `user_id = auth.uid()` |
| Employees cannot change status or manager_comment, even on their own rows | trigger `guard_use_case_changes` (RLS is per row, not per column) |
| New use cases always start as Idea with no comment | same trigger on INSERT |
| Managers read all use cases and update status + manager_comment | `is_manager()` in select/update policies; trigger limits managers to those two columns on other people's rows |
| Nobody can change a use case's author; employees can edit content only while status is `Idea` | trigger `guard_use_case_changes` (migration `20261213120000_harden_use_cases.sql`) |
| Managers cannot delete others' use cases | delete policy is own-rows only |
| Users cannot change their own role | trigger `guard_profile_changes` |
| New profiles always get role employee | trigger `handle_new_user` (security definer) inserts `employee` |
| Managers can read all profiles (author names) | select policy on `profiles` with `is_manager()` |
| All logged-in users read departments | select policy `to authenticated using (true)` |
| Frontend uses only the publishable key | `src/lib/supabaseClient.js`; `service_role` never in code, repo or Netlify |

The triggers only enforce rules when `auth.uid()` is not null. In the Supabase SQL editor `auth.uid()` is null, so seeding data and promoting the manager by hand still work.

## Data API grants
If "Grant API access to new tables automatically" was OFF when the Supabase project was created, add these (in a migration) or the API returns "permission denied":
```sql
grant usage on schema public to authenticated;
grant select on public.departments to authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.use_cases to authenticated;
```

## Reading data from the frontend
- Author name and department name in one query:
  `supabase.from('use_cases').select('*, profiles(full_name), departments(name)')`
- Employee pages do not need to filter by `user_id` for security (RLS does it), but filter anyway for clarity and for managers' own "My use cases" page: `.eq('user_id', session.user.id)`.
- Always order by `created_at` descending for lists.
- Always check `error` on every Supabase call and show it.

## Changing the schema later
- New file in `supabase/migrations/`, e.g. `20261214120000_add_category.sql`. Never edit an applied migration.
- Run it in the Supabase SQL editor, then commit it.
- Adding an AI tool also changes the check constraint `use_cases_ai_tool_check` (see skill `add-ai-tool`).

## Security tests (all must pass; record the result in the pull request)
Run as an ordinary employee (browser console on the live or local app, with the supabase client available during testing):
1. Read another user's use case: `supabase.from('use_cases').select('*').eq('id', '<other id>')` returns an empty list.
2. Change own status: `supabase.from('use_cases').update({ status: 'In use' }).eq('id', '<own id>')` returns an error.
3. Change own manager_comment: same, must fail.
4. Change own role: `supabase.from('profiles').update({ role: 'manager' }).eq('id', '<own id>')` returns an error.
5. Create a use case with `status: 'In use'`: the saved row has status `Idea`.
6. Delete another user's use case: nothing is deleted.
As the manager: reading all, changing status and comment works; changing another user's title fails; deleting another user's use case deletes nothing.
Finally search the repo and Netlify variables for `service_role`: must find nothing.
