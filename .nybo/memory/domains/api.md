# Domain: api

## Overview
Backend API conventions for the Express server — route handlers, validation, and response shapes.

## Conventions

- [API-001] Validate enum fields using a named Set constant (e.g. VALID_PRIORITIES) and a dedicated helper (e.g. isValidPriority()), returning HTTP 400 with a human-readable message on invalid input. Reuse the same helper across POST and PATCH handlers.
<!-- added: 2026-06-22 | feature: task-priorities | confidence: high | verified: 2026-06-22 -->

## Patterns

## Gotchas
