# Task Priorities — Software Design Document

## Source

Business requirements, features (F-01–F-04), acceptance criteria (AC-001–AC-014), and screen description (SCR-001) live in [requirement.md](./requirement.md).

---

## Intention

Adds a `priority` field (`"high" | "medium" | "low" | null`) to the Task model so users can signal urgency when creating or editing tasks. The list auto-sorts to surface high-priority work; a colour-coded inline badge lets users cycle priority without leaving the list.

---

## Use Cases

| Use Case | Description | AC refs |
|----------|-------------|---------|
| UC-01 — Create task with priority | User selects a priority in the form and submits | AC-006, AC-007 |
| UC-02 — Change task priority inline | User clicks a badge to cycle the priority | AC-009, AC-010 |
| UC-03 — View sorted list | App renders tasks in priority order after any change | AC-012, AC-013, AC-014 |

---

## Technical Requirements

| ID | Category | Requirement |
|----|----------|-------------|
| NFR-T01 | Compatibility | No new npm dependencies; server.js and public/*.js are plain ESM / vanilla JS |
| NFR-T02 | Correctness | Sort must be stable — equal-priority tasks retain insertion order |
| NFR-T03 | Validation | Server rejects unknown priority values with HTTP 400 |

---

## Test Cases

### TC-001 — POST creates task with priority (AC-001) [MANUAL]

**Given** the server is running with an empty task list
**When** `POST /api/tasks` is sent with `{ title: "X", priority: "high" }`
**Then** response is HTTP 201 with `{ priority: "high" }` and GET returns the task with `priority: "high"`

### TC-002 — POST defaults priority to null (AC-002) [MANUAL]

**Given** the server is running
**When** `POST /api/tasks` is sent with `{ title: "X" }` (no priority)
**Then** response body includes `{ priority: null }`

### TC-003 — PATCH updates priority (AC-003) [MANUAL]

**Given** a task exists with `priority: null`
**When** `PATCH /api/tasks/:id` is sent with `{ priority: "low" }`
**Then** response body includes `{ priority: "low" }`

### TC-004 — PATCH rejects invalid priority (AC-004) [MANUAL]

**Given** a task exists
**When** `PATCH /api/tasks/:id` is sent with `{ priority: "urgent" }`
**Then** response is HTTP 400

### TC-005 — Badge visible without interaction (AC-008) [MANUAL]

**Given** a task with `priority: "high"` is rendered
**When** the list is viewed
**Then** a red-tinted pill labelled "High" is visible on that row

### TC-006 — Badge click cycles priority (AC-009) [MANUAL]

**Given** a task shows "High" badge
**When** the badge is clicked
**Then** priority changes to "medium" and the list re-sorts immediately

### TC-007 — Sort: active before done, high before low (AC-012, AC-013) [MANUAL]

**Given** the list has tasks: active-Low, active-High, done-High, active-unset
**When** the list renders
**Then** order is: active-High, active-Low, active-unset, done-High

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
    }
```

| Entity | Key Fields | Notes |
|--------|-----------|-------|
| Task | id, title, done, priority | `priority` is new; nullable string enum |

### API / Data Contracts

| Endpoint | Method | Change |
|----------|--------|--------|
| `/api/tasks` | GET | Each task now includes `priority` field |
| `/api/tasks` | POST | Accepts optional `priority`; defaults to `null`; rejects unknown values |
| `/api/tasks/:id` | PATCH | Accepts optional `priority`; validates if present |

### Tradeoffs

| Tradeoff | We chose | Over | Rationale |
|----------|----------|------|-----------|
| Client-side sort | Sort in `render()` | Server-side sorted GET | No DB, simpler; consistent with existing client-driven approach |
| Cycle on badge click | Single click cycles priority | Dropdown picker on each row | Fewer DOM elements; matches the requirement's "inline, no modal" constraint |
