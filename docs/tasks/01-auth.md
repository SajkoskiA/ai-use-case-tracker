# Task 01: Authentication (branch `feature/auth`)

## Goal
Sign up, log in, log out, protected pages. Then deploy to Netlify immediately.

## Read first
docs/SPEC.md (Authentication, Roles), docs/DATABASE.md (profiles)

## Prerequisite
The Supabase migration has been run in the SQL editor (profiles are created by a trigger on sign-up) and email confirmation is OFF.
If you are not sure, ask me before building.

## Build
1. `src/context/AuthContext.jsx`:
   - Keeps `session`, `profile` (id, full_name, role) and `loading`.
   - Uses `supabase.auth.getSession()` + `onAuthStateChange`; loads the profile from `profiles` where `id = user.id`.
   - Exposes `signUp(fullName, email, password)` (store `full_name` in `options.data`), `signIn`, `signOut`, `isManager`.
2. `pages/Signup.jsx`: full name, email, password (min 6), error/loading states, link to login. The role is NEVER a field.
3. `pages/Login.jsx`: email, password, error/loading states, link to signup, and a clearly visible box
   "Demo manager: email / password" using `DEMO_MANAGER` from constants (with a button that fills the form is optional).
4. `components/ProtectedRoute.jsx`: while loading show a spinner/text; logged out -> `<Navigate to="/login" />`.
5. `components/Navbar.jsx`: app name, "My use cases", and (manager only) "Review" and "Dashboard", user name, Log out button.
6. `components/Footer.jsx`: link to `GITHUB_URL`, shown on every page.
7. Routes in `App.jsx`: `/login`, `/signup`, `/my-use-cases` (protected, placeholder page for now), `/` redirects sensibly.
   Logged-in users who open `/login` or `/signup` are redirected to `/my-use-cases`.

## Done when
- A new user can sign up, is logged in, sees `/my-use-cases` placeholder; logout returns to login.
- Opening `/my-use-cases` logged out redirects to `/login`.
- A refresh keeps the user logged in.
- The profile row exists with role `employee` (check in Supabase Table Editor).
- `npm run build` passes (use skill `pre-pr-check`).

## Git and deploy
Commit, push, pull request, merge. Then connect Netlify (docs/DEPLOYMENT.md), set env vars and `_redirects`, set the Supabase Site URL, and test sign-up/login/refresh on the live URL in a private window.
