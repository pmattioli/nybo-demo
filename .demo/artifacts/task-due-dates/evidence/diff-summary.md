# Diff Summary — task-due-dates

## server.js
- Added `dueDate` to both seed tasks (active seed set overdue: `"2026-07-03"`)
- Added `DUE_DATE_RE` regex + `isValidDueDate(v)` helper
- POST handler: extracts `dueDate` (default `null`), validates, adds to task object
- PATCH handler: validates and applies `dueDate` when present in request body

## src/api.js
- `createTask(title, priority, dueDate)` now sends `dueDate` in the POST body
- Updated response-shape comment to include `dueDate`

## src/App.jsx
- Exported `today()` and `isOverdue(task)` helpers
- `FILTER_TITLES.overdue` + `matchesFilter` "overdue" branch
- `counts.overdue` (live count)
- `handleAdd(title, priority, dueDate)` threads `dueDate` into `createTask`

## src/components/NewTaskForm.jsx
- Added `dueDate` state and `<input type="date" class="due-input">`
- Passes `dueDate || null` to `onAdd`; resets on submit

## src/components/TaskItem.jsx
- Imports `isOverdue` from App.jsx
- Added `formatDue()` (short, timezone-safe label)
- Renders a `.due-date` chip after the title; `.overdue` class when overdue

## src/components/Sidebar.jsx
- Added `{ id: "overdue", label: "Overdue", icon: "⏰" }` to FILTERS

## src/styles.css
- `.new-task` → `flex-wrap: wrap`
- Added `.due-input` (date picker), `.due-date` (muted chip), `.due-date.overdue` (red)
