# Task Priorities — Progress

## Tasks

- [x] T1 — Server: add `priority` field + `isValidPriority()` validation to `server.js`
  - Added `priority: null` to seed tasks
  - Added `VALID_PRIORITIES` set and `isValidPriority()` helper
  - POST `/api/tasks` extracts and validates `priority`, defaults to `null`
  - PATCH `/api/tasks/:id` validates and applies `priority` when present
  - All seed tasks return `priority` on GET

- [x] T3 — Styles: priority badge classes in `public/styles.css`
  - `.priority-badge` base pill class added
  - `.priority-high` (red), `.priority-medium` (amber), `.priority-low` (green) added
  - `.priority-unset` transparent click target added
  - `select` form element style added

- [x] T2 — Frontend: form selector, badge rendering, inline cycle, sort in `public/app.js` + `public/index.html`
  - `PRIORITY_ORDER` + `sortTasks()` stable-sort helper added
  - `CYCLE` map + `cyclePriority()` PATCH helper added
  - `createPriorityBadge()` returns keyboard-accessible `<button>` with correct classes
  - `render()` wraps loop with `sortTasks()` and inserts badge after checkbox
  - Form submit reads `#priority-select` value and sends `priority` in POST body
  - Priority select added to `index.html` form before submit button
