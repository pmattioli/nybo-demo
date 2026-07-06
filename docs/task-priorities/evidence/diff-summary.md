# Diff Summary — task-priorities

## server.js
- Added `priority: null` to both seed tasks
- Added `VALID_PRIORITIES = new Set(["high", "medium", "low", null])` constant
- Added `isValidPriority(v)` helper function
- POST handler: extracts `priority` from body (default `null`), validates, adds to task object
- PATCH handler: validates and applies `priority` when present in request body

## public/styles.css
- Added `select` element style (form layout)
- Added `.priority-badge` base class (pill shape, transparent by default)
- Added `.priority-badge.priority-high` (red: #fee2e2 / #b91c1c)
- Added `.priority-badge.priority-medium` (amber: #fef9c3 / #92400e)
- Added `.priority-badge.priority-low` (green: #dcfce7 / #166534)
- Added `.priority-badge.priority-unset` (transparent click target)

## public/index.html
- Added `<select id="priority-select">` with blank default + High/Medium/Low options

## public/app.js
- Added `PRIORITY_ORDER` lookup object
- Added `sortTasks(tasks)` stable-sort: done last, then high→medium→low→unset
- Added `CYCLE` lookup object for badge click cycling
- Added `cyclePriority(task)` async PATCH helper
- Added `createPriorityBadge(task)` returns accessible `<button>` with correct CSS classes
- Updated `render()` to call `sortTasks()` and insert badge into each `li`
- Updated form submit handler to read `#priority-select` value and include `priority` in POST body
- Added select reset after successful form submit
