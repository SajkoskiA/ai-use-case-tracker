# Task 03: Manager review (branch `feature/manager-review`)

## Goal
The manager sees all use cases, filters them, changes status and writes a comment.

## Read first
docs/SPEC.md (Manager: Review), docs/DATABASE.md

## Prerequisite
The demo manager exists and its role is `manager` (sign up as manager@demo.com / Demo1234!, then run `supabase/set-manager.sql`, then log in again).
Sample data is loaded (`supabase/seed.sql`) so there is something to review.

## Build
1. `components/ManagerRoute.jsx`: wraps ProtectedRoute logic; if `profile.role !== 'manager'` redirect to `/my-use-cases`. (This is only for UX; the database is the real protection.)
2. `pages/Review.jsx` (route `/review`):
   - Loads ALL use cases with `select('*, profiles(full_name), departments(name)')`, newest first.
   - Columns/cards: author name, title, problem, AI tool, department, hours saved per week, status, manager comment, date.
   - Filters: status (All + `STATUSES`) and department (All + departments from the database). Filtering may happen in the browser.
   - Per use case: status dropdown and a short comment field with a Save button.
   - Saving updates ONLY `status` and `manager_comment` for that row. Show saving/success/error feedback.
   - Empty and error states.
3. Navbar shows "Review" and "Dashboard" only for managers.

## Done when
- The manager sees all use cases including those of other users, with author names.
- Filters work alone and combined.
- Changing status and comment persists after a refresh.
- Logged in as the employee who owns that use case, the new status and comment are visible (read-only).
- An employee opening `/review` is redirected; trying the manager update from an employee session fails in the database.
- `npm run build` passes (skill `pre-pr-check`).

## Git
Commit, push, pull request, merge, test on the live site with the demo manager.
