# T1 — Server: Priority Field + Validation

## Scope

| File | Change type | Description |
|------|-------------|-------------|
| `server.js` | Modified | Add `priority` to task schema, validate on POST and PATCH |

## Changes

### Data Layer — seed tasks
Add `priority: null` to both seed tasks in the `tasks` array literal.

```js
// Before
{ id: 1, title: "Try the demo app", done: true }
// After
{ id: 1, title: "Try the demo app", done: true, priority: null }
```

### Validation helper
Add a module-level constant and inline guard:

```js
const VALID_PRIORITIES = new Set(["high", "medium", "low", null]);

function isValidPriority(v) {
  return VALID_PRIORITIES.has(v === undefined ? null : v);
}
```

### POST /api/tasks
After the existing `title` check, extract and validate `priority`:

```js
const priority = req.body?.priority ?? null;
if (!isValidPriority(priority)) {
  return res.status(400).json({ error: "priority must be high, medium, low, or null" });
}
const task = { id: nextId++, title, done: false, priority };
```

### PATCH /api/tasks/:id
After the existing `done` and `title` checks, add:

```js
if ("priority" in req.body) {
  if (!isValidPriority(req.body.priority)) {
    return res.status(400).json({ error: "priority must be high, medium, low, or null" });
  }
  task.priority = req.body.priority;
}
```

## Design Rationale

Single Responsibility: validation logic is extracted into `isValidPriority()` rather than duplicated in two route handlers. No new dependencies — consistent with the project's zero-dependency constraint.

## Dependencies

None — T1 is the foundation for T2.

## Done When

- [ ] `POST /api/tasks` with `priority: "high"` returns `{ priority: "high" }` (AC-001)
- [ ] `POST /api/tasks` without `priority` returns `{ priority: null }` (AC-002)
- [ ] `PATCH /api/tasks/:id` with `priority: "low"` updates and returns new priority (AC-003)
- [ ] `PATCH /api/tasks/:id` with `priority: "urgent"` returns HTTP 400 (AC-004)
- [ ] `GET /api/tasks` returns `priority` field on every task (AC-005)
- [ ] Server starts without errors (`npm run dev`)

## Interfaces Produced

| Name | Signature | Kind |
|------|-----------|------|
| task.priority | `"high" \| "medium" \| "low" \| null` | field |

## Standalone Verifiable

Yes — curl or browser DevTools against the running server verifies all five acceptance criteria before T2 starts.
