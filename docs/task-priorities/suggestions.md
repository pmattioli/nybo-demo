# Suggestions — task-priorities

## Quick Wins

[S001] Add a `npm run lint` script (e.g. with eslint --ext .js) to catch syntax and style issues automatically. Currently `node --check` is the only guard.

[S002] Reset the priority select back to blank after form submit — already done in this implementation, but worth documenting as a UX convention for future form fields.

## Future Enhancements

[S003] Persist tasks to localStorage or a JSON file so priority assignments survive server restarts. The current in-memory store resets on every `npm run dev`.

[S004] Add keyboard shortcut (e.g. `p`) to cycle priority on the focused task row — improves power-user experience without changing the visual design.

[S005] Filter/group by priority — a tab strip ("All / High / Medium / Low") above the list would let users focus without scrolling.

## Technical Debt

[S006] No automated test runner. All 7 test cases are [MANUAL]. Adding a lightweight test harness (e.g. `node:test` built-in) would let CI gate on API contract correctness without new dependencies.

[S007] `CYCLE` map uses `"null"` string key as a workaround for `null` object key lookup. This is correct but non-obvious — a comment explaining the `?? "null"` pattern would help future contributors.

## Questions for the Human

[S008] Should the cycle order wrap from `null → high`, or should a second unset click leave priority as `null` (i.e. a one-way ratchet)? Current implementation cycles null → high → medium → low → null.

[S009] The `select` in the form has no default width constraint — on very wide viewports it may grow disproportionately. Should a max-width (e.g. `8rem`) be added?
