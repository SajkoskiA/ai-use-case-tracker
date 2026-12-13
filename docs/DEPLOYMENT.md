# Git, GitHub, Netlify and Supabase workflow

## Git rules
- One GitHub repository for the whole project. The Vite project folder IS the repo root.
- `main` must always be deployable. Never commit feature work directly to `main`.
- One branch per feature: `feature/auth`, `feature/use-case-form`, `feature/manager-review`, `feature/dashboard`.
- Every branch is merged into `main` through a pull request on GitHub.
- Commit often; messages say what changed ("Add login page with demo manager box", not "update").
- `.env` is in `.gitignore`. `.env.example` has the variable names and no values.

Per-feature routine:
```
git checkout main && git pull
git checkout -b feature/<name>
# build, test locally, run npm run build
git add .
git commit -m "<what changed>"
git push -u origin feature/<name>
# GitHub: open pull request -> merge into main -> Netlify deploys
```
Before opening a pull request use the `pre-pr-check` skill.

## Supabase (one time)
1. Create the project (free). Keep the database password somewhere safe.
2. Authentication > Sign In / Providers > Email: turn OFF "Confirm email".
3. Project Settings > API: copy the Project URL and the anon / publishable key. Never the `service_role` key.
4. SQL Editor: run `supabase/migrations/*.sql` in filename order, then `supabase/seed.sql`.
5. After the first Netlify deploy: Authentication > URL Configuration > Site URL = the Netlify URL.
6. Create the demo manager by signing up in the app, then run `supabase/set-manager.sql`. Log out and in again.
7. Free projects pause after about a week without activity. Open the dashboard and restore the project if needed, before submitting and until graded.

## Netlify (one time, then automatic)
1. Add new site > Import from GitHub > choose the repo.
2. Build command `npm run build`, publish directory `dist` (also in `netlify.toml`).
3. Site settings > Environment variables: `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`.
   Environment variables only apply to NEW builds: trigger a redeploy after adding them.
4. `public/_redirects` must contain `/* /index.html 200` (otherwise refreshing any page except home returns 404).
5. Deploy right after the auth feature is merged, then after every merge.

## Local environment
`cp .env.example .env`, fill both values, `npm install`, `npm run dev`.

## Troubleshooting
| Symptom | Likely cause |
|---|---|
| 404 after refresh on Netlify | `_redirects` missing or not in `public/` |
| "Invalid API key" / network error on live site | Netlify env vars missing, or no redeploy after adding them |
| Sign-up asks for email confirmation | "Confirm email" still on in Supabase |
| "permission denied for table" | Data API grants missing (see docs/DATABASE.md) |
| Manager sees only own use cases | Role not set to manager, or not logged in again after setting it |
| Author name missing in Review | Embed `profiles(full_name)` missing, or manager select policy on profiles missing |
| App stops working after a week | Free Supabase project paused: restore it |

## Final submission
Submit only the live Netlify URL. Run the acceptance checklist in `docs/SPEC.md` first, in a private browser window.
