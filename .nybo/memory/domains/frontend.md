# Domain: frontend

## Overview
Client-side conventions for the React (JSX) frontend — component structure, state management, and accessibility.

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

- All mutations (add, toggle, delete, priority change) call `refresh()`, which re-fetches the full task list from the API. No local state patching or optimistic updates — the server is the source of truth.
- Lookup maps (PRIORITY_ORDER, CYCLE, FILTER_TITLES) are module-level constants, not defined inside components. Keep pure data out of the render function.
- Sorting is pure — `sortTasks` spreads into a new array before sorting and never mutates state.
- Sidebar badge counts are derived via `useMemo` over the task list, not tracked as separate state.

## Gotchas

- Every user action triggers a full re-fetch. This is intentionally simple — do not add optimistic updates without explicit discussion.
- All task state lives in `App`. Child components receive data and handlers as props and own no state of their own.
