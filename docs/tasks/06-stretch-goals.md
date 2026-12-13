# Task 06: Stretch goals (OPTIONAL, no effect on the grade)

Only start after Task 05 is fully done and submitted-ready. Never risk the working app: use branches and check the live site after merging.

## A. Auto-categorization (branch `feature/auto-category`)
1. New migration: add `category text` to `use_cases` with a check for: Writing, Analysis, Customer support, Coding, Research, Automation, Other.
2. Edge Function `categorize-use-case` in `supabase/functions/categorize-use-case/index.ts`:
   - receives `{ title, problem }`, calls an LLM API (Claude or OpenAI), returns exactly one category from the fixed list (fall back to `Other` on anything unexpected).
   - reads the API key from a Supabase secret (`supabase secrets set LLM_API_KEY=...`). The key NEVER appears in the frontend, the repository, `.env.example` values, or Netlify.
3. Deploy with the Supabase CLI: `supabase functions deploy categorize-use-case`.
4. After a use case is created, the frontend calls the function and saves the result in `category` (failure must not break creating the use case).
5. Dashboard card "Use cases per category" (use the `add-dashboard-card` skill).
Note: the trigger that protects status/manager_comment does not cover `category`; decide with me whether category updates go through the function only.

## B. Screenshot attachment (branch `feature/screenshot`)
1. New migration: private Storage bucket `use-case-screenshots`, a column `screenshot_path text` on `use_cases`.
2. Storage policies: only the author can upload to their own folder (`<user_id>/...`); only the author and managers can read.
3. UI: one image per use case (file input, size/type limit), shown via a signed URL; replace and remove.
4. Test with two employees and the manager.
