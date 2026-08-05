# Task Due Dates — Verification Plan

## T1: Server Due-Date Field

### Test Scenarios

| Scenario | Input | Expected |
|----------|-------|----------|
| Create with due date | POST `{ title: "X", dueDate: "2026-08-01" }` | 201 + `{ dueDate: "2026-08-01" }` |
| Default null on create | POST `{ title: "X" }` | 201 + `{ dueDate: null }` |
| Update due date | PATCH `{ dueDate: "2026-09-15" }` | 200 + `{ dueDate: "2026-09-15" }` |
| Clear due date | PATCH `{ dueDate: null }` | 200 + `{ dueDate: null }` |
| Malformed rejected | POST/PATCH `{ dueDate: "next tuesday" }` | 400 |
| GET returns dueDate | GET /api/tasks | All tasks include `dueDate` |

### Gate Criteria

- [ ] AC-001 — POST with a valid date → stored [MANUAL]
- [ ] AC-006 — POST without date → `dueDate: null`; PATCH updates it [MANUAL]
- [ ] AC-007 — malformed date → HTTP 400 [MANUAL]

### Failure Triage

| If this fails | Check first | Root cause pattern |
|---|---|---|
| AC-001 / AC-006 | POST handler in server.js | `dueDate` missing from task object literal |
| AC-007 | `isValidDueDate()` | regex too loose, or `undefined`/`null` not allowed |
| GET missing field | seed `let tasks = [...]` | seed objects missing `dueDate` |

---

## T3: Styles

### Gate Criteria

- [ ] `.due-date` renders a muted clock chip [MANUAL]
- [ ] `.due-date.overdue` renders red [MANUAL]
- [ ] `.new-task` wraps at 32rem without overflow [MANUAL]
- [ ] No regressions to `.list li`, `.priority-badge` [MANUAL]

---

## T2: Frontend Chip + Overdue View

### Test Scenarios

| Scenario | Action | Expected |
|----------|--------|----------|
| Form default | Open app | Date picker blank |
| Create with date | Pick a date, submit | Task appears with a chip |
| Create without date | Leave blank, submit | Task has no chip |
| Overdue highlight | Active task past due | Chip is red |
| Done not overdue | Mark an overdue task done | Chip turns muted; drops out of Overdue view |
| Overdue view | Click "Overdue" | Only overdue tasks listed; count matches |

### Gate Criteria

- [ ] AC-002 — dated task shows a chip [MANUAL]
- [ ] AC-003 — active past-due task chip is red [MANUAL]
- [ ] AC-004 — done past-due task chip is not red [MANUAL]
- [ ] AC-005 — "Overdue" view filters + shows a live count [MANUAL]

### Failure Triage

| If this fails | Check first | Root cause pattern |
|---|---|---|
| AC-003 / AC-004 | `isOverdue()` in App.jsx | `task.done` short-circuit missing |
| AC-005 count | `counts.overdue` | filter uses `isOverdue` not `priority` |
| chip label wrong day | `formatDue()` | parse without `T00:00:00` → UTC drift |

---

## End-to-End Verification

1. `npm run build` → clean (Vite build succeeds)
2. Start server: `npm start`; open `http://localhost:3000`
3. Seed task "Implement a feature with nybo" shows a **red** "Jul 3" chip (overdue)
4. Add "Ship the demo" with a future date → muted chip
5. Add "No date task" with no date → no chip
6. Click **Overdue** → count = 1, only the seed task listed
7. Mark the overdue task done → chip turns muted; Overdue count → 0
8. Reload → state resets (in-memory store), seed overdue chip is red again

**Final gate:** all acceptance criteria pass; `npm run build` clean.
