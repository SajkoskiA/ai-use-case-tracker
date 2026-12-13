---
name: add-dashboard-card
description: Add one card to the manager dashboard (a pure stats function, a card component, one line in Dashboard.jsx). Use whenever a new dashboard number or table is requested.
---

# Add a dashboard card

Follow the pattern set by the first card ("Total hours saved per week"). One card = one commit.

1. **Rule check** (docs/SPEC.md, "Decisions where the spec is silent"): hours always count ONLY `In use` use cases, except the "most used AI tools" count, which counts all statuses.
2. **Stats function** in `src/lib/dashboardStats.js`: a pure function `(useCases) => result`. No Supabase calls, no React. Convert hours with `toHours()` (`Number(x) || 0`). Use `STATUSES` / `AI_TOOLS` from `src/lib/constants.js`, never retype the strings.
3. **Card component** in `src/components/dashboard/<Name>Card.jsx`. Reuse `StatCard` as the wrapper (title, content). Show hours with `formatHours()` (max 1 decimal). Handle the empty case (a short "No data" line).
4. **Wire it up**: import the function and card in `src/pages/Dashboard.jsx`, compute from the already loaded `useCases`, add the card to the grid. Do not add a new query.
5. **Check**: `npm run build`, then compare the numbers by hand with the Supabase Table Editor.
6. **Docs**: if the dashboard changed in a way CLAUDE.md describes, update it.
