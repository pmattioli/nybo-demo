# Curate Report — task-due-dates

Feedback and reusable knowledge extracted from this feature by the **curator** agent.

## Conventions confirmed

- **api / validation** — Nullable field validators follow the `isValidX(v)` shape and
  treat `undefined` as `null` (see `isValidPriority`, `isValidDueDate`). Reused, not
  duplicated, across POST and PATCH handlers.
- **frontend / derived state** — Time-relative flags (e.g. `overdue`) are *derived on
  render* via a shared helper (`isOverdue` in `App.jsx`), never persisted, so they can't
  go stale.

## Patterns worth reusing

- **Chip components** mirror `.priority-badge` proportions and reuse the design tokens
  (`--glass-border`, `--muted`) plus the shared red palette for "danger" states.
- **ISO date strings** are compared lexicographically (`dueDate < today()`), avoiding
  `Date` object timezone drift.

## Follow-ups routed to ROADMAP

- Inline due-date editing (PATCH already supports it) — see suggestions.md S001.
- Add `node:test` so the `dueDate` validation contract is gated in CI — S006.

_No new domain files created; conventions filed under existing `api` and `frontend` domains._
