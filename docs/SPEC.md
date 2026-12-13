# Spec: AI Use-Case Tracker

Source: "AI Use-Case Tracker: Project Spec", AI Implementers Academy, Dec 7, 2026.
The spec gives NO due date. Grade is 1 if the live Netlify app works, 0 if it does not.

## Goal
Build and deploy a web app where employees log the ways they use AI at work and a manager reviews them.
The app shows how many hours per week AI saves the company, by tool and by department.

## Roles
Every new sign-up is an `employee`. The `manager` role is set by hand in the Supabase dashboard and can never be chosen by the user.

| Role | Can do |
|---|---|
| Employee | Sign up, log in, create use cases, see/edit/delete ONLY their own, see status and manager comment on their own |
| Manager | Everything an employee can do, plus see all use cases, filter them, change status, add a comment, see the dashboard |

## Required features (all must work on the live link)

### Authentication
- Sign up and log in with email + password (Supabase Auth). Log out.
- Pages behind login redirect to the login page when logged out.
- Sign-up collects `full_name`.

### Employee: My use cases
- List of the logged-in user's own use cases, newest first: title, AI tool, hours saved per week, status.
- Form to create a use case:
  - Title (required)
  - Problem it solves (required, multi-line)
  - AI tool used (dropdown: ChatGPT, Claude, Copilot, Gemini, Other)
  - Department (dropdown, loaded from the database)
  - Hours saved per week (number, 0 or more)
- Edit and delete their own use cases.
- New use cases start with status `Idea`. The employee SEES status and manager comment but cannot change them.

### Manager: Review
- List of all use cases from all employees, with the author's name.
- Filters by status and by department.
- Change status: Idea, Testing, In use, Rejected.
- Add or edit a short manager comment.

### Manager: Dashboard
- Total hours saved per week, counting ONLY use cases with status `In use`.
- Number of use cases per status.
- Hours saved per week by department.
- The most used AI tools.
- Charts optional; numbers in cards or a simple table are enough.

### Other
- At least 10 sample use cases across at least 3 departments (so the dashboard shows real numbers).
- Footer link to the project's GitHub repository.
- The login page shows the email and password of a demo manager account.

## Decisions where the spec is silent (change only on purpose)
1. "Hours saved per week by department" counts only `In use` use cases, so the departments add up to the total.
2. "Most used AI tools" = number of use cases per tool (all statuses), sorted high to low; show hours (In use) next to it as extra information.
3. Department of a use case = `use_cases.department_id` (chosen in the form), not the author's profile department.
4. A manager also has the "My use cases" page for their own entries (they can do everything an employee can).
5. Managers cannot delete other people's use cases and cannot edit their content, only `status` and `manager_comment`.
6. Demo manager login: `manager@demo.com` / `Demo1234!` (shown on the login page via `DEMO_MANAGER` in `src/lib/constants.js`).

## Security (summary, details in docs/DATABASE.md)
- Rules live in the database, not the frontend.
- RLS on every table. Employees: own use cases only. Employees cannot change status/manager_comment (trigger). Users cannot change their own role. All logged-in users can read departments.
- Frontend uses only the anon (publishable) key. `service_role` never appears in frontend code, repo or Netlify.
- Every rule must be tested: as an employee, reading another user's use case and changing your own status must both fail.

## Workflow requirements (summary, details in docs/DEPLOYMENT.md)
- Built with Claude Code, not Lovable.
- CLAUDE.md written before the first feature and kept up to date.
- One GitHub repo, `main` always deployable, one branch per feature, merge via pull request, commit often.
- `.env` in `.gitignore`, `.env.example` committed.
- At least one custom skill in `.claude/skills/<name>/SKILL.md`, USED at least once, committed.
- Netlify connected to GitHub, env vars set, `public/_redirects`.
- Supabase: Site URL = Netlify URL, email confirmation OFF, project must be active (free projects pause after about a week without activity).

## Stretch goals (optional, do not affect the grade; see docs/tasks/06-stretch-goals.md)
1. `category` column + Edge Function `categorize-use-case` (LLM key as a Supabase secret) + dashboard count per category.
2. One screenshot per use case in a private Storage bucket (only author and managers can view).

## Acceptance checklist (run in a private browser window on the live URL)
- [ ] The URL opens over https and the login page loads without errors
- [ ] A new user can sign up, log in and log out
- [ ] As an employee, a new use case can be created and appears in My use cases with status Idea
- [ ] The employee can edit and delete their own use case
- [ ] The employee does not see use cases created by other users
- [ ] The demo manager can log in and sees all use cases, including the grader's
- [ ] The manager can filter by status and department, change a status and add a comment
- [ ] Back in the employee account, the new status and comment are visible
- [ ] The dashboard shows numbers that match the data
- [ ] Refreshing any page does not return a 404
- [ ] The footer links to the GitHub repository
