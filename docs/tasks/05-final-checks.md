# Task 05: Sample data, footer and final checks (branch `feature/final-checks`)

## Goal
Everything on the live URL passes the grader's checklist.

## Read first
docs/SPEC.md (acceptance checklist), docs/DATABASE.md (security tests), docs/DEPLOYMENT.md

## Do
1. Sample data: confirm `supabase/seed.sql` was run: at least 10 use cases across at least 3 departments, a mix of statuses with some `In use`.
   (The seed is a SQL file kept in the repo; it is not run by the app.)
2. Footer: `GITHUB_URL` in `src/lib/constants.js` is the real repository URL; the footer link is on every page and opens the repo.
3. Login page shows the demo manager email and password and they work.
4. Make sure `CLAUDE.md` is current (stack, structure, routes, tables, commands, rules) and the custom skill(s) are committed under `.claude/skills/`.
5. Security: run every test in docs/DATABASE.md ("Security tests") and write the results in the pull request. Search the repo and `git log -p` for `service_role` and for committed `.env` values: must find nothing.
6. Supabase: Site URL is the Netlify URL; email confirmation is off; project is active (not paused).
7. Netlify: latest deploy is from `main`, env vars set, refresh on `/my-use-cases`, `/review`, `/dashboard` gives no 404.
8. Run the acceptance checklist from docs/SPEC.md in a private browser window, using a brand-new employee account (like the grader will).

## Done when
Every checkbox in the acceptance checklist is ticked on the live URL.

## Then
Submit the Netlify URL on the platform. Keep the Supabase project active until it is graded.
