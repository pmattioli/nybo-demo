# Domain: api

## Overview
Backend API conventions for the Express server — route handlers, validation, and response shapes.

## Conventions

- [API-001] Validate enum fields using a named Set constant (e.g. VALID_PRIORITIES) and a dedicated helper (e.g. isValidPriority()), returning HTTP 400 with a human-readable message on invalid input. Reuse the same helper across POST and PATCH handlers.
<!-- added: 2026-06-22 | feature: task-priorities | confidence: high | verified: 2026-06-22 -->

- [API-002] Nullable field validators follow the isValidX(v) shape and treat `undefined` as `null` (see isValidPriority, isValidDueDate). Reuse the same helper across POST and PATCH handlers rather than duplicating the check.
<!-- added: 2026-07-06 | feature: task-due-dates | confidence: high | verified: 2026-07-06 -->

## Patterns

- Use `"field" in req.body` (not `req.body.field !== undefined`) to detect optional nullable fields in PATCH handlers — this distinguishes an explicit `null` from a field that simply wasn't sent.
- Deletes: filter-reassign the tasks array (`tasks = tasks.filter(...)`). Updates: find the task object and mutate it in place.
- Errors always return JSON with a single `"error"` string field and an appropriate HTTP status code (400 bad input, 404 not found).

## Gotchas

- The store is in-memory — all data is lost on server restart. This is intentional. Do not add persistence without explicit discussion.
- PATCH returns 404 for an unknown task ID, not 400. "Not found" and "bad input" are distinct error conditions and must not be conflated.
