# T2 — Frontend: Date Picker, Chip, Overdue View

## Scope

| File | Change type | Description |
|------|-------------|-------------|
| `src/api.js` | Modified | `createTask()` sends `dueDate` |
| `src/App.jsx` | Modified | `isOverdue()` helper, `overdue` filter + count, thread `dueDate` |
| `src/components/NewTaskForm.jsx` | Modified | `<input type="date">` + local state |
| `src/components/TaskItem.jsx` | Modified | Render date chip; red when overdue |
| `src/components/Sidebar.jsx` | Modified | "Overdue" nav item |

## Changes

### `src/api.js`
Extend the create wrapper:

```js
export async function createTask(title, priority, dueDate) {
  const res = await fetch("/api/tasks", {
    method: "POST",
    headers: JSON_HEADERS,
    body: JSON.stringify({ title, priority, dueDate }),
  });
  return res.json();
}
```

### `src/App.jsx`
Export a shared overdue helper (TaskItem reuses it):

```js
export function today() {
  return new Date().toISOString().slice(0, 10);
}

export function isOverdue(task) {
  if (!task.dueDate || task.done) return false;
  return task.dueDate < today();
}
```

- `FILTER_TITLES.overdue = "Overdue"`
- `matchesFilter`: `if (filter === "overdue") return isOverdue(task);`
- `counts.overdue = tasks.filter(isOverdue).length`
- `handleAdd(title, priority, dueDate)` → `createTask(title, priority, dueDate)`

### `src/components/NewTaskForm.jsx`
Add `dueDate` state and an `<input type="date">`; pass it to `onAdd`; reset on submit.

```jsx
onAdd(trimmed, priority || null, dueDate || null);
```

### `src/components/TaskItem.jsx`
Import `isOverdue` from `App.jsx`; render a chip after the title when `task.dueDate`
is set, with a short `formatDue()` label and `.overdue` class when overdue.

### `src/components/Sidebar.jsx`
Add `{ id: "overdue", label: "Overdue", icon: "⏰" }` to `FILTERS` (before "Completed").

## Design Rationale

`isOverdue()` lives once in `App.jsx` and is imported by `TaskItem` — no duplicated
time logic (DRY). Overdue is derived on every render, so it stays correct as the day
rolls over without any persisted flag.

## Dependencies

- T1 — `task.dueDate` field on the API
- T3 — `.due-input`, `.due-date`, `.due-date.overdue` classes

## Done When

- [ ] Form date picker present; blank by default (AC-001)
- [ ] Submitting with a date creates a task carrying that `dueDate` (AC-001)
- [ ] Dated task shows a chip like "Jul 3" (AC-002)
- [ ] Active past-due task shows a red chip (AC-003)
- [ ] Done past-due task chip is *not* red (AC-004)
- [ ] "Overdue" nav item filters + shows a live count (AC-005)

## Interfaces Consumed

| From | Name |
|------|------|
| T1 | task.dueDate |
| T3 | .due-input, .due-date, .due-date.overdue |

## Standalone Verifiable

Yes — end-to-end in the browser once T1 + T3 are in.
