# Domain: api

## Overview
Backend API conventions for the Express server — route handlers, validation, and response shapes.

## Conventions

- [API-001] Validate enum fields using a named Set constant (e.g. VALID_PRIORITIES) and a dedicated helper (e.g. isValidPriority()), returning HTTP 400 with a human-readable message on invalid input. Reuse the same helper across POST and PATCH handlers.
<!-- added: 2026-06-22 | feature: task-priorities | confidence: high | verified: 2026-06-22 -->

- [API-002] Nullable field validators follow the isValidX(v) shape and treat `undefined` as `null` (see isValidPriority, isValidDueDate). Reuse the same helper across POST and PATCH handlers rather than duplicating the check.
<!-- added: 2026-07-06 | feature: task-due-dates | confidence: high | verified: 2026-07-06 -->

## Patterns

## Gotchas
