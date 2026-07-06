# Feature Requirement: Task Due Dates

## Goal

Users need to know *when* a task is due, not just how important it is. Priorities
tell you what matters; due dates tell you what's late. Adding an optional due date
— and surfacing overdue work — lets users act before things slip.

## User stories

- As a user, I can set a due date when creating a task so I capture the deadline up front.
- As a user, I can see each task's due date at a glance so I don't have to open anything.
- As a user, overdue tasks are visually obvious so I can act on what's late first.
- As a user, I can jump to an "Overdue" view so I can focus only on tasks past their date.

## Acceptance criteria

1. The add-task form exposes a date picker; default is no due date (unset).
2. Each task with a due date displays a compact date chip (e.g. "Jul 3").
3. A task is *overdue* when its due date is before today **and** it is not done; overdue chips render in red.
4. Done tasks are never marked overdue, even if their date has passed.
5. The sidebar gains an "Overdue" view that filters to overdue tasks, with a live count.
6. The server stores `dueDate` on each task and accepts it on `POST` and `PATCH`.
7. The server rejects a malformed `dueDate` (not `YYYY-MM-DD` and not null) with HTTP 400.

## Scope

**In:**
- `dueDate` field on the task data model (server-side), ISO `YYYY-MM-DD` or `null`
- Date picker in the create form
- Due-date chip on each task row, with overdue styling
- "Overdue" sidebar filter + live count
- Overdue = `dueDate < today && !done`

**Out:**
- Editing the due date inline after creation (create-time only for now)
- Time-of-day / reminders / notifications
- Recurring due dates
- Persistence (still in-memory — no DB change)
- Timezone handling beyond local calendar date

## Technical context

- **Server:** `server.js` — Express, ESM, in-memory array (`tasks`). Add `dueDate`
  (`"YYYY-MM-DD" | null`) to the task schema; accept + validate on `POST /api/tasks`
  and `PATCH /api/tasks/:id`.
- **API client:** `src/api.js` — extend `createTask()` to send `dueDate`.
- **Frontend:** React (`src/`). `NewTaskForm.jsx` gains an `<input type="date">`;
  `TaskItem.jsx` renders the chip; `App.jsx` adds the `overdue` filter + count and an
  `isOverdue()` helper; `Sidebar.jsx` gains the "Overdue" nav item.
- **Styles:** `src/styles.css` — `.due-input`, `.due-date`, `.due-date.overdue`.
- No new dependencies required.
