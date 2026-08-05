# Task Due Dates — Feature Plan Overview

**Spec:** [spec.md](../spec/spec.md) | **Requirement:** [requirement.md](../spec/requirement.md)

## Problem

Tasks carry priority but no deadline. Users can't tell what's late, and there's no way
to focus on overdue work.

## Solution

- Add `dueDate` to the Task model on the server with validation (T1)
- Extend the API client + create form with a date picker (T2)
- Render a due-date chip per task; derive + surface "overdue" (red chip, "Overdue" view) (T2)
- Add due-date chip + overdue CSS (T3)

## Task Index

| # | Task | Files touched | Depends on |
|---|------|---------------|------------|
| T1 | Server: `dueDate` field + validation | `server.js` | — |
| T2 | Frontend: date input, chip, overdue view | `src/api.js`, `src/App.jsx`, `src/components/NewTaskForm.jsx`, `src/components/TaskItem.jsx`, `src/components/Sidebar.jsx` | T1, T3 |
| T3 | Styles: due-date chip + overdue | `src/styles.css` | — |

## Dependency Graph

```mermaid
flowchart LR
    T1["T1: Server\n(server.js)"] --> T2["T2: Frontend\n(src/*)"]
    T3["T3: Styles\n(src/styles.css)"] --> T2
```

T1 and T3 are independent and can be implemented in parallel. T2 depends on both.
