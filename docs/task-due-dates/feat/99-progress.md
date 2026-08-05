# Task Due Dates — Progress

## Tasks

- [x] T1 — Server: add `dueDate` field + `isValidDueDate()` validation to `server.js`
  - Added `dueDate` to both seed tasks (active seed set overdue for a visible demo)
  - Added `DUE_DATE_RE` + `isValidDueDate()` helper alongside `isValidPriority`
  - POST `/api/tasks` extracts + validates `dueDate`, defaults to `null`
  - PATCH `/api/tasks/:id` validates + applies `dueDate` when present
  - All seed tasks return `dueDate` on GET

- [x] T3 — Styles: due-date chip + overdue in `src/styles.css`
  - `.due-input` date-picker style added
  - `.due-date` muted clock chip added
  - `.due-date.overdue` red variant added
  - `.new-task` set to `flex-wrap: wrap` for the fourth control

- [x] T2 — Frontend: date input, chip, overdue view
  - `src/api.js`: `createTask()` now sends `dueDate`
  - `src/App.jsx`: exported `today()` + `isOverdue()`; added `overdue` filter title,
    `matchesFilter` branch, and `counts.overdue`; `handleAdd` threads `dueDate`
  - `src/components/NewTaskForm.jsx`: added `<input type="date">` + state + reset
  - `src/components/TaskItem.jsx`: imports `isOverdue`; renders `formatDue()` chip with
    `.overdue` class
  - `src/components/Sidebar.jsx`: added "Overdue" (⏰) nav item
