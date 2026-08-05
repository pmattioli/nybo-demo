# Task Due Dates — Software Design Document

## Source

Business requirements, features, acceptance criteria (AC-001–AC-014), and screen
description live in [requirement.md](./requirement.md).

---

## Intention

Adds an optional `dueDate` field (`"YYYY-MM-DD" | null`) to the Task model so users can
capture a deadline at create time. Each task renders a compact date chip; tasks whose
date has passed and are not yet done are surfaced as **overdue** (red chip + a dedicated
"Overdue" sidebar view with a live count). Builds directly on the existing
`task-priorities` slice — same in-memory store, same client-side derive-and-render loop.

---

## Use Cases

| Use Case | Description | AC refs |
|----------|-------------|---------|
| UC-01 — Create task with due date | User picks a date in the form and submits | AC-001, AC-006 |
| UC-02 — See a due date | App renders a date chip on each dated task | AC-002 |
| UC-03 — Spot overdue work | Overdue tasks render red; "Overdue" view lists them | AC-003, AC-004, AC-005 |

---

## Technical Requirements

| ID | Category | Requirement |
|----|----------|-------------|
| NFR-T01 | Compatibility | No new npm dependencies; React + Vite + Express as-is |
| NFR-T02 | Correctness | "Overdue" is derived from `dueDate < today && !done` — never persisted |
| NFR-T03 | Validation | Server rejects a non-`YYYY-MM-DD`, non-null `dueDate` with HTTP 400 |
| NFR-T04 | Timezone | Dates are compared as local calendar strings; no UTC drift across a day boundary |

---

## Test Cases

### TC-001 — POST creates task with due date (AC-001) [MANUAL]

**Given** the server is running
**When** `POST /api/tasks` is sent with `{ title: "X", dueDate: "2026-08-01" }`
**Then** response is HTTP 201 with `{ dueDate: "2026-08-01" }` and GET returns it

### TC-002 — POST defaults dueDate to null (AC-006) [MANUAL]

**Given** the server is running
**When** `POST /api/tasks` is sent with `{ title: "X" }` (no dueDate)
**Then** response body includes `{ dueDate: null }`

### TC-003 — PATCH updates dueDate (AC-006) [MANUAL]

**Given** a task exists with `dueDate: null`
**When** `PATCH /api/tasks/:id` is sent with `{ dueDate: "2026-09-15" }`
**Then** response body includes `{ dueDate: "2026-09-15" }`

### TC-004 — PATCH/POST rejects malformed dueDate (AC-007) [MANUAL]

**Given** the server is running
**When** a request is sent with `{ dueDate: "next tuesday" }`
**Then** response is HTTP 400

### TC-005 — Chip visible without interaction (AC-002) [MANUAL]

**Given** a task with `dueDate: "2026-07-03"` is rendered
**When** the list is viewed
**Then** a chip labelled "Jul 3" is visible on that row

### TC-006 — Overdue chip is red (AC-003) [MANUAL]

**Given** an active task with a `dueDate` before today
**When** the list is viewed
**Then** its chip renders with the `.overdue` (red) styling

### TC-007 — Done tasks are never overdue (AC-004) [MANUAL]

**Given** a done task with a `dueDate` before today
**When** the list is viewed
**Then** its chip is *not* red and it is absent from the "Overdue" view

### TC-008 — Overdue view + count (AC-005) [MANUAL]

**Given** two active overdue tasks and one upcoming task
**When** the "Overdue" nav item is clicked
**Then** the count reads 2 and only the two overdue tasks are listed

---

## Architecture

### Data Model

```mermaid
erDiagram
    TASK {
        number id PK
        string title
        boolean done
        string priority "high|medium|low|null"
        string dueDate "YYYY-MM-DD|null"
    }
```

| Entity | Key Fields | Notes |
|--------|-----------|-------|
| Task | id, title, done, priority, dueDate | `dueDate` is new; nullable ISO date string |

### API / Data Contracts

| Endpoint | Method | Change |
|----------|--------|--------|
| `/api/tasks` | GET | Each task now includes `dueDate` |
| `/api/tasks` | POST | Accepts optional `dueDate`; defaults `null`; 400 on malformed |
| `/api/tasks/:id` | PATCH | Accepts optional `dueDate`; validates if present |

### Overdue derivation (client)

```mermaid
flowchart LR
    A["task.dueDate"] --> B{"dueDate present?"}
    B -- no --> N["not overdue"]
    B -- yes --> C{"task.done?"}
    C -- yes --> N
    C -- no --> D{"dueDate < today?"}
    D -- yes --> O["overdue → red chip + Overdue view"]
    D -- no --> N
```

### Tradeoffs

| Tradeoff | We chose | Over | Rationale |
|----------|----------|------|-----------|
| Derive overdue on client | `isOverdue()` in `App.jsx` | Persist an `overdue` flag | Overdue is time-relative; persisting it would go stale the next day |
| Calendar-date string | `"YYYY-MM-DD"` compared as strings | JS `Date` objects | Lexicographic compare of ISO dates is correct and timezone-free |
| Create-time date only | Date set in the form | Inline edit per row | Keeps scope tight; matches priority slice's incremental approach |
