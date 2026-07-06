# Suggestions — task-due-dates

## Quick Wins

[S001] Add an inline due-date editor on each row (like the priority badge cycle) so
users can reschedule without recreating the task. `PATCH` already accepts `dueDate`.

[S002] Show "Today" / "Tomorrow" instead of the raw date for near-term tasks — a small
`formatDue()` tweak that improves scannability.

## Future Enhancements

[S003] Sort by due date within a priority group (soonest first) so imminent work rises.

[S004] A "Due soon" view (next 3 days) to complement "Overdue".

[S005] Persist tasks (localStorage or a JSON file) so due dates survive a server
restart — the in-memory store resets on every run.

## Technical Debt

[S006] No automated test runner. All 8 test cases are [MANUAL]. `node:test` (built-in,
zero-dependency) would let CI gate the `dueDate` validation contract automatically.

[S007] `isOverdue()` computes `today()` per call. Fine at this scale; if the list grows
large, hoist `today()` once per render.

## Questions for the Human

[S008] Should a task due *today* count as overdue, or only strictly before today?
Current behaviour: due today is **not** overdue (`dueDate < today`).

[S009] Should marking a task done clear its due date, or keep it for history? Current
behaviour keeps it (chip turns muted, drops out of the Overdue view).
