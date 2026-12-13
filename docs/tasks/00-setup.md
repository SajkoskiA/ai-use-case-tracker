# Task 00: Setup (branch `feature/setup`)

## Goal
A running empty app that builds, with the project structure from CLAUDE.md, ready for features.

## Read first
CLAUDE.md, docs/DEPLOYMENT.md

## Build
1. The folder already contains a Vite + React app. Do not delete existing files. Check that `.gitignore` ignores `.env`, `node_modules`, `dist`.
2. Install: `react-router-dom`, `@supabase/supabase-js`, Tailwind CSS with the official Vite plugin (follow the current Tailwind docs for Vite).
3. `src/lib/supabaseClient.js`: create the client from `import.meta.env.VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. Throw a clear error if either is missing.
4. `src/lib/constants.js`:
   - `AI_TOOLS = ['ChatGPT','Claude','Copilot','Gemini','Other']`
   - `STATUSES = ['Idea','Testing','In use','Rejected']`
   - `GITHUB_URL` (placeholder, I will set the real one)
   - `DEMO_MANAGER = { email: 'manager@demo.com', password: 'Demo1234!' }`
5. Create the folders from CLAUDE.md (empty files are fine).
6. Confirm `public/_redirects`, `netlify.toml` and `.env.example` exist.
7. Replace the Vite demo content with a simple "AI Use-Case Tracker" placeholder page.

## Done when
- `npm run build` passes and `npm run dev` shows the placeholder.
- CLAUDE.md matches what was built (update it if not).
- No `.env` or secrets in `git status`.

## Git
Commit as "Scaffold Vite React app with Supabase client and constants", push, pull request, merge.
