# T1 — Server: Due-Date Field + Validation

## Scope

| File | Change type | Description |
|------|-------------|-------------|
| `server.js` | Modified | Add `dueDate` to task schema, validate on POST and PATCH |

## Changes

### Data Layer — seed tasks
Add `dueDate` to both seed tasks. Give the active seed a past date so overdue is
visible on first load.

```js
// After
{ id: 1, title: "Try the demo app", done: true, priority: null, dueDate: null },
{ id: 2, title: "Implement a feature with nybo", done: false, priority: "high", dueDate: "2026-07-03" },
```

### Validation helper
Add a module-level regex + guard alongside `isValidPriority`:

```js
const DUE_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function isValidDueDate(v) {
  if (v === undefined || v === null) return true;
  return typeof v === "string" && DUE_DATE_RE.test(v) && !Number.isNaN(Date.parse(v));
}
```

### POST /api/tasks
After the priority check:

```js
const dueDate = req.body?.dueDate ?? null;
if (!isValidDueDate(dueDate)) {
  return res.status(400).json({ error: "dueDate must be an ISO date (YYYY-MM-DD) or null" });
}
const task = { id: nextId++, title, done: false, priority, dueDate };
```

### PATCH /api/tasks/:id
After the priority block:

```js
if ("dueDate" in req.body) {
  if (!isValidDueDate(req.body.dueDate)) {
    return res.status(400).json({ error: "dueDate must be an ISO date (YYYY-MM-DD) or null" });
  }
  task.dueDate = req.body.dueDate ?? null;
}
```

## Design Rationale

Mirrors the existing `isValidPriority` pattern — one small guard reused across both
handlers (SRP). Regex + `Date.parse` rejects both wrong-shape and impossible dates.
No new dependencies.

## Dependencies

None — T1 is the foundation for T2.

## Done When

- [ ] `POST` with `dueDate: "2026-08-01"` returns `{ dueDate: "2026-08-01" }` (AC-001)
- [ ] `POST` without `dueDate` returns `{ dueDate: null }` (AC-006)
- [ ] `PATCH` with `dueDate: "2026-09-15"` updates and returns it (AC-006)
- [ ] `POST`/`PATCH` with `dueDate: "next tuesday"` returns HTTP 400 (AC-007)
- [ ] `GET` returns `dueDate` on every task
- [ ] `node --check server.js` exits 0

## Interfaces Produced

| Name | Signature | Kind |
|------|-----------|------|
| task.dueDate | `"YYYY-MM-DD" \| null` | field |

## Standalone Verifiable

Yes — curl / DevTools against the running server verifies all four AC before T2 starts.
