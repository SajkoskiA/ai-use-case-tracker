# Task 04: Manager dashboard (branch `feature/dashboard`)

## Goal
Four sets of numbers that exactly match the data.

## Read first
docs/SPEC.md (Manager: Dashboard, Decisions), `.claude/skills/add-dashboard-card/SKILL.md`

## Build
1. `pages/Dashboard.jsx` (route `/dashboard`, manager only): loads all use cases once (with department name), computes everything with pure functions in `src/lib/dashboardStats.js`, renders cards in a responsive grid. Loading, error and empty states.
2. Create the first card yourself to establish the pattern:
   - `components/dashboard/StatCard.jsx` (title, big number, subtitle) and the card "Total hours saved per week" (In use only).
3. Then USE THE SKILL `add-dashboard-card` for each remaining card (this satisfies the "use the custom skill at least once" requirement; commit after each card):
   - "Use cases per status" (all four statuses, show 0 when none)
   - "Hours saved per week by department" (In use only; table or cards)
   - "Most used AI tools" (count of use cases per tool, sorted high to low; hours of In use cases next to it)
4. Numbers: `hours_saved_per_week` is numeric, convert with `Number(x) || 0`, display with at most 1 decimal.

## Done when
- With the seed data: total hours = sum of hours of In use use cases only (verify by hand against Supabase Table Editor).
- The department rows add up to the total.
- The status counts add up to the number of use cases.
- Changing a status in Review changes the dashboard after reload.
- An employee cannot open `/dashboard`.
- `npm run build` passes (skill `pre-pr-check`).

## Git
One commit per card, push, pull request, merge, check the live site.
