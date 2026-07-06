# Task Priorities — Verification Plan

## T1: Server Priority Field

### Test Scenarios

| Scenario | Input | Expected |
|----------|-------|----------|
| Happy path — create with priority | POST `{ title: "X", priority: "high" }` | 201 + `{ priority: "high" }` |
| Default null on create | POST `{ title: "X" }` | 201 + `{ priority: null }` |
| Update priority | PATCH `{ priority: "low" }` on existing task | 200 + `{ priority: "low" }` |
| Invalid priority rejected | PATCH `{ priority: "urgent" }` | 400 |
| GET returns priority | GET /api/tasks | All tasks include `priority` field |

### Gate Criteria

- [ ] AC-001 — POST with `priority: "high"` → task created with that value [MANUAL]
- [ ] AC-002 — POST without priority → `priority: null` in response [MANUAL]
- [ ] AC-003 — PATCH sets priority [MANUAL]
- [ ] AC-004 — PATCH with invalid value → HTTP 400 [MANUAL]
- [ ] AC-005 — GET returns `priority` on all tasks [MANUAL]

### Failure Triage

| If this fails | Check first | Root cause pattern |
|---|---|---|
| AC-001 / AC-002 | POST handler in server.js | Missing `priority` in task object literal |
| AC-004 | `isValidPriority()` | `undefined` not handled; `null` not in Set |
| AC-005 | Seed tasks in `let tasks = [...]` | Seed objects missing `priority` field |

---

## T3: Styles

### Gate Criteria

- [ ] `.priority-high` renders red-tinted pill [MANUAL]
- [ ] `.priority-medium` renders amber-tinted pill [MANUAL]
- [ ] `.priority-low` renders green-tinted pill [MANUAL]
- [ ] Unset badge is invisible but click target remains [MANUAL]
- [ ] No regressions on existing `li`, `button`, `input` layout [MANUAL]

---

## T2: Frontend Badge + Sort

### Test Scenarios

| Scenario | Action | Expected |
|----------|--------|----------|
| Form default | Open app | Priority select shows blank placeholder |
| Create with priority | Select "High", submit | New task appears with red badge "High" |
| Create without priority | Leave select blank, submit | New task has no visible badge |
| Badge click cycles | Click "High" badge | Badge changes to "Medium"; task moves down if others exist |
| Cycle to null | Click "Low" badge | Badge disappears; click target still present |
| Done task badge | Mark task done | Badge still visible on done row |
| Sort correctness | Mix of active/done with varied priorities | active-High → Medium → Low → unset → done |

### Gate Criteria

- [ ] AC-006 — Form with "High" selected creates task with `priority: "high"` [MANUAL]
- [ ] AC-007 — Form with blank selection creates task with `priority: null` [MANUAL]
- [ ] AC-008 — High task shows red pill "High" without hover [MANUAL]
- [ ] AC-009 — Clicking "High" badge → "Medium", list re-sorts [MANUAL]
- [ ] AC-010 — Clicking "Low" badge → priority null, badge invisible [MANUAL]
- [ ] AC-011 — Done tasks retain visible priority badge [MANUAL]
- [ ] AC-012 — Active-High sorts above active-Low and unset [MANUAL]
- [ ] AC-013 — Active-High sorts above done-High [MANUAL]
- [ ] AC-014 — Changing priority triggers immediate re-sort [MANUAL]

### Failure Triage

| If this fails | Check first | Root cause pattern |
|---|---|---|
| AC-006 / AC-007 | `priority-select` value in submit handler | `value` of blank `<option>` must become `null` |
| AC-009 / AC-010 | `cyclePriority` + CYCLE map | Key `"null"` vs JS `null` mismatch |
| AC-012–AC-014 | `sortTasks()` PRIORITY_ORDER map | Key uses string `"null"` not JS `null` |
| AC-011 | `createPriorityBadge` | Must not skip badge for done tasks |

---

## End-to-End Verification

1. Start server: `npm run dev`
2. Open `http://localhost:3000`
3. Verify list loads with seed tasks; both show no badge (priority: null)
4. Create task "Buy milk" with priority "High" — badge "High" (red) visible; task sorts to top
5. Create task "Walk dog" with priority "Low" — badge "Low" (green) visible; below "Buy milk"
6. Create task "Read" with no priority — no badge; below "Walk dog"
7. Click "High" badge on "Buy milk" — badge changes to "Medium"; re-sorts
8. Click "Low" badge on "Walk dog" — badge disappears; "Walk dog" moves to bottom of active
9. Mark "Buy milk" done — strikethrough; moves below all active tasks; badge still visible
10. Verify "Walk dog" (now unset) sorts above done "Buy milk"

**Final gate:** all 14 acceptance criteria pass.
