# Domain: frontend

## Overview
Client-side conventions for the vanilla-JS frontend — rendering, DOM patterns, and accessibility.

## Conventions

- [FE-001] Apply display-order sorting inside render() (or equivalent re-render function) rather than at load time, so the list always reflects current sort criteria on any state change.
<!-- added: 2026-06-22 | feature: task-priorities | confidence: high | verified: 2026-06-22 -->

- [FE-002] When keying a lookup object (CYCLE, ORDER maps) on a value that can be null, store the null state under the string key "null" and coalesce with `value ?? "null"` at lookup time. Add an inline comment explaining the pattern.
<!-- added: 2026-06-22 | feature: task-priorities | confidence: high | verified: 2026-06-22 -->

- [FE-003] Implement clickable inline badges as <button> elements for keyboard accessibility — no additional ARIA role or tabindex is required.
<!-- added: 2026-06-22 | feature: task-priorities | confidence: high | verified: 2026-06-22 -->

- [FE-004] Reset each form field (including selects) to its blank/default state immediately after a successful form submission, before the next render cycle.
<!-- added: 2026-06-22 | feature: task-priorities | confidence: medium | verified: 2026-06-22 -->

- [FE-005] Derive time-relative flags (e.g. overdue) on render via a shared helper (isOverdue in App.jsx) instead of persisting them, so they can never go stale.
<!-- added: 2026-07-06 | feature: task-due-dates | confidence: high | verified: 2026-07-06 -->

## Patterns

## Gotchas
