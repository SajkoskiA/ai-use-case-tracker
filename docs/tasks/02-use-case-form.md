# Task 02: My use cases (branch `feature/use-case-form`)

## Goal
Employees create, see, edit and delete their own use cases.

## Read first
docs/SPEC.md (Employee: My use cases), docs/DATABASE.md (use_cases, reading data, security rules)

## Build
1. `pages/MyUseCases.jsx` (route `/my-use-cases`):
   - Loads `use_cases` for the logged-in user, newest first (`created_at` descending), embedded department name.
   - Shows title, AI tool, department, hours saved per week, status (`StatusBadge`), and the manager comment when present.
   - Empty state ("No use cases yet") and error state.
   - Button "New use case" opens the form; each row has Edit and Delete.
2. `pages/UseCaseForm.jsx` (or a modal/section, your choice, keep it simple), used for create and edit:
   - Title (required), Problem it solves (required, textarea), AI tool (select from `AI_TOOLS`), Department (select loaded from `departments`, ordered by name), Hours saved per week (number input, min 0, step 0.5).
   - Client-side validation with clear messages. The database also validates.
   - On create send ONLY: user_id (current user), title, problem, ai_tool, department_id, hours_saved_per_week.
   - On edit send ONLY those same editable fields (never `status`, `manager_comment`, `user_id`, `role`).
3. Delete asks for confirmation, then deletes; the list updates.
4. `components/StatusBadge.jsx`: colored badge per status (Idea, Testing, In use, Rejected).
5. The employee sees status and manager comment read-only (plain text, no inputs).

## Done when
- Create: new use case appears at the top with status Idea.
- Edit and delete work; validation blocks empty title/problem and negative hours.
- A second user does NOT see the first user's use cases (test with two accounts).
- Running the employee security tests from docs/DATABASE.md fails where it should (status change, other user's data).
- `npm run build` passes (skill `pre-pr-check`).

## Git
Commit in small steps (list, form, edit/delete). Push, pull request, merge, check the live site.
