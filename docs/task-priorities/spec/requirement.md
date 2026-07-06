# Task Priorities — Requirement

**Version:** 1.0.0
**Date:** June 2026
**Owner:** pablo.mattioli@nybblegroup.com

---

## 1. Requirement Overview

Users need to signal urgency on tasks. Right now all tasks look identical — there is no way to distinguish critical from nice-to-have work. Adding a priority level (Low / Medium / High) lets users focus on what matters most, surfacing high-priority tasks automatically at the top of the list.

| Axis | What it solves | For whom |
|---|---|---|
| Capture | User can assign and change a priority on any task | User |
| Visibility | Each task shows its priority at a glance without extra interaction | User |
| Order | List auto-sorts so the most urgent tasks surface to the top | User |

---

## 3. Detailed Features

### F-01: Priority Field on Task Data Model (System)

**Description**
The server stores a `priority` field (`"high" | "medium" | "low" | null`) on every task object. New tasks accept `priority` via `POST /api/tasks`; existing tasks accept it via `PATCH /api/tasks/:id`. Seed tasks default to `null`.

**Actor:** System
**Priority:** Must
**Screen:** —

#### Business Rules

| ID | Rule |
|---|---|
| BR-001 | Valid values are `"high"`, `"medium"`, `"low"`, and `null` (unset). Any other value is rejected with HTTP 400. |
| BR-002 | When `priority` is omitted on POST, the task is created with `priority: null`. |
| BR-003 | PATCH updates only the fields provided — existing `priority` is unchanged when not sent. |

#### Acceptance Criteria

| ID | Criterion | Expected Result |
|---|---|---|
| AC-001 | POST /api/tasks with `priority: "high"` | Task created with `priority: "high"` in response |
| AC-002 | POST /api/tasks without `priority` | Task created with `priority: null` |
| AC-003 | PATCH /api/tasks/:id with `priority: "low"` | Task updated; `priority: "low"` in response |
| AC-004 | PATCH /api/tasks/:id with invalid `priority: "urgent"` | HTTP 400 returned |
| AC-005 | GET /api/tasks returns `priority` field on every task | All tasks include `priority` field |

---

### F-02: Priority Selector in Create Form (User)

**Description**
The add-task form exposes a `<select>` element with options: unset (default), Low, Medium, High. When the form is submitted, the selected value is sent as `priority` in the POST body.

**Actor:** User
**Priority:** Must
**Screen:** SCR-001

#### Business Rules

| ID | Rule |
|---|---|
| BR-004 | Default selected option is unset (no priority). |
| BR-005 | The selector is part of the existing inline form — no modal or separate page. |

#### Acceptance Criteria

| ID | Criterion | Expected Result |
|---|---|---|
| AC-006 | User submits form with "High" selected | New task has `priority: "high"` |
| AC-007 | User submits form with no priority selected | New task has `priority: null` |

---

### F-03: Inline Priority Badge and Toggle (User)

**Description**
Each task row displays a priority badge (colour indicator + label). The user can cycle the priority inline (High → Medium → Low → unset → High) by clicking the badge — no modal required. Each click issues a PATCH and re-renders the list.

**Actor:** User
**Priority:** Must
**Screen:** SCR-001

#### Business Rules

| ID | Rule |
|---|---|
| BR-006 | Badge shows label: "High", "Medium", "Low", or nothing when unset. |
| BR-007 | Badge background colour: High = red-tinted, Medium = amber-tinted, Low = green-tinted, unset = neutral. |
| BR-008 | Clicking cycles: High → Medium → Low → null → High. |
| BR-009 | Done tasks display the badge but the click-to-cycle is still active. |

#### Acceptance Criteria

| ID | Criterion | Expected Result |
|---|---|---|
| AC-008 | High-priority task shows red badge labelled "High" | Badge visible without hover/click |
| AC-009 | User clicks a "High" badge | Priority becomes "Medium"; list re-sorts |
| AC-010 | User clicks a "Low" badge | Priority becomes null; badge disappears |
| AC-011 | Done task still shows priority badge | Badge visible on completed task row |

---

### F-04: Auto-Sort by Priority (System + User)

**Description**
The task list re-sorts after every render: active tasks ordered High → Medium → Low → unset, with all done tasks sorted below all active tasks regardless of priority. Sorting is applied client-side in `render()` before insertion.

**Actor:** System
**Priority:** Must
**Screen:** SCR-001

#### Business Rules

| ID | Rule |
|---|---|
| BR-010 | Sort order: active-High first, active-Medium, active-Low, active-unset, then done tasks (same priority sub-order). |
| BR-011 | Tasks with equal priority retain their original insertion order (stable sort). |

#### Acceptance Criteria

| ID | Criterion | Expected Result |
|---|---|---|
| AC-012 | List contains High, Low, and unset active tasks | Rendered order: High → Low → unset |
| AC-013 | List contains active-High and done-High tasks | Active-High appears before done-High |
| AC-014 | User changes a task from Low to High | List immediately re-sorts; task moves to top |

---

## 5. UI/UX — Screen Descriptions

| | |
|---|---|
| **Prototype type** | Mermaid wireframe (structural reference) |
| **Prototype status** | Draft |

### SCR-001: Task List (User)

**Access:** App root `/`

**Purpose:** Single screen — create tasks, view the sorted list, toggle priority and done state.

#### Wireframe — SCR-001

```mermaid
block-beta
  columns 3

  block:form:3
    titleInput["[Title input       ]"] prioritySelect["[Priority ▾]"] addBtn["[Add]"]
  end

  block:list:3
    columns 1
    row1["[ ] [High badge] Buy milk               [✕]"]
    row2["[ ] [Med badge]  Call dentist            [✕]"]
    row3["[ ] —            Walk the dog            [✕]"]
    row4["[x] [Low badge]  Read article (done)     [✕]"]
  end
```

#### Visual Description

**Form zone** — inline row: title input (flex-grow), priority `<select>` (fixed width), Add button. Consistent with existing form layout.

**List zone** — each row: checkbox | priority badge (if set) | title | delete button. Badge is a small pill with background colour and short label. Rows are sorted: active-High → active-Medium → active-Low → active-unset → done (any priority).
