# AI Use-Case Tracker

Web app where employees log how they use AI at work and a manager reviews the entries.
The dashboard shows the hours per week that AI saves, by tool and by department.
Course project for AI Implementers Academy. Built with Claude Code (not Lovable).
Grade: 1 if the live Netlify app works, 0 if not. Everything below serves that goal.

Full requirements and data rules (always loaded):
@docs/SPEC.md
@docs/DATABASE.md

More detail, read when relevant:
- `docs/DEPLOYMENT.md` - Git workflow, Netlify, Supabase settings
- `docs/tasks/` - one task file per feature branch (see "How to work")

## Stack
- Vite + React (JavaScript, no TypeScript) + react-router-dom
- Tailwind CSS (official Vite plugin)
- Supabase: Auth (email + password), Postgres, Row Level Security
- Hosting: Netlify free tier, auto-deploy from GitHub `main`

## Commands
- `npm install` - install dependencies
- `npm run dev` - run locally (http://localhost:5173)
- `npm run build` - production build into `dist/` (must pass before every pull request)
- `npm run preview` - serve the production build locally
- `npm run lint` - Oxlint (config in `.oxlintrc.json`; React hooks rules are errors)
- There is no test runner. Verify by `npm run build`, manual checks, and the security tests in `docs/DATABASE.md`.

## Current state
Done: task 00 (setup), task 01 (auth) and task 02 (My use cases: list, inline create/edit form in `UseCaseForm`, delete, `StatusBadge`; employees can edit only while status is `Idea`, enforced by the DB trigger). Task 04 (dashboard: `Dashboard`, `dashboardStats.js`, four cards in `components/dashboard/`, `ManagerRoute` on `/dashboard`) is built; skill `add-dashboard-card` now exists. Task 03 (manager `Review` page with status/department filters and per-row status + comment save) is built. Remaining: task 05 (final checks) and optional 06 (stretch). `.claude/skills/` holds only `add-dashboard-card`; `pre-pr-check` and `add-ai-tool` do not exist yet (run `npm run build` and `npm run lint` by hand). `GITHUB_URL` in `constants.js` is set to the real repo. `docs/tasks/00-setup.md` and `docs/DEPLOYMENT.md` say `VITE_SUPABASE_ANON_KEY`, but the code uses `VITE_SUPABASE_PUBLISHABLE_KEY` as in this file. `BrowserRouter` and `AuthProvider` wrap the app in `main.jsx`. `useAuth()` exposes `session, profile, profileError, loading, isManager, signUp, signIn, signOut`.

## Look and feel
Styling is Tailwind only, no extra libraries. Shared look lives in `src/index.css`: aurora gradient body, font Plus Jakarta Sans (Google Fonts link in `index.html`), and component classes `page`, `card`, `card-hover`, `input`, `label`, `btn-primary`, `btn-secondary`, `btn-link`, `chip`, `error-box`, `gradient-text`. Use these classes instead of repeating long utility strings. `AuthShell` wraps Login/Signup; `dashboard/Bar.jsx` draws the bars in dashboard cards.

## Environment variables
Copy `.env.example` to `.env`. Values come from Supabase > Project Settings > API.
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY` (publishable key ONLY)

## Folder structure
```
src/
  main.jsx                 entry + router
  App.jsx                  routes
  lib/
    supabaseClient.js      the single Supabase client (publishable key)
    constants.js           AI_TOOLS, STATUSES, GITHUB_URL, DEMO_MANAGER
    dashboardStats.js      pure functions that compute dashboard numbers
  context/AuthContext.jsx  session + profile (role), signUp/signIn/signOut
  components/
    ProtectedRoute.jsx     logged-out -> /login
    ManagerRoute.jsx       non-managers -> /my-use-cases
    Navbar.jsx
    Footer.jsx             GitHub repo link
    StatusBadge.jsx
    dashboard/             StatCard + other dashboard cards
  pages/
    Login.jsx              shows demo manager email + password
    Signup.jsx
    MyUseCases.jsx         own list + create/edit/delete
    UseCaseForm.jsx
    Review.jsx             manager: all use cases, filters, status, comment
    Dashboard.jsx          manager: numbers
public/_redirects          /* /index.html 200
netlify.toml               build settings
supabase/
  migrations/              schema, triggers, RLS (source of truth)
  seed.sql                 sample data, run manually
  set-manager.sql          promote the demo manager, run manually
docs/                      spec, database, deployment, task files
.claude/skills/            custom skills
```

## Routes
`/login`, `/signup` (public) - `/my-use-cases` (logged in) - `/review`, `/dashboard` (manager only).
`/` redirects to `/my-use-cases` when logged in, otherwise to `/login`.

## How to work
- Work on ONE task file at a time from `docs/tasks/` (e.g. "do docs/tasks/01-auth.md").
  Read the task file and the docs it points to, make a short plan, then build.
- Create the feature branch named in the task file before changing code.
- Finish with the task's "Done when" checks, then tell me exactly what to commit and test.
- Do not start the next task by yourself.
- For anything touching RLS, triggers or the schema: explain the plan and options in plain language FIRST and wait for my approval before writing SQL.

## Rules Claude Code must follow
1. Security lives in the database (RLS + triggers). Hiding a button is NOT security. Never rely on frontend checks alone.
2. Frontend uses only the Supabase publishable key. NEVER use, write or commit the `service_role` key anywhere (code, repo, Netlify, docs, chat).
3. Never commit `.env`. Keep `.env.example` with variable names and no values.
4. Every schema/RLS change is a NEW file in `supabase/migrations/` named `YYYYMMDDHHMMSS_description.sql`. Never edit an applied migration.
5. Git: never commit directly to `main`. One branch per feature, merged through a pull request. Commit often with messages that say what changed.
6. `main` must always be deployable: run `npm run build` before every pull request.
7. Keep the code simple and readable. No extra libraries unless needed. Every data call shows loading and error states.
8. Never send `status` or `manager_comment` from employee forms. Never send `role` from any form.
9. Use constants (`STATUSES`, `AI_TOOLS`) instead of repeating strings.
10. Do not add features that are not in the spec without asking.
11. Update this file whenever the stack, structure, tables, routes or commands change.
12. Use the project skills in `.claude/skills/` for repeated tasks: `add-dashboard-card`, `add-ai-tool`, `pre-pr-check`.
