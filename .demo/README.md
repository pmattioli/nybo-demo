# nybo live-demo kit — `task-due-dates`

This folder pre-stages a complete feature so you can walk the nybo lifecycle
(**plan → run → verify → curate → ship**) *instantly* by typing the **real nybo slash
commands** — no waiting minutes per phase. Nothing here ships with the app; `.demo/` is
scaffolding.

## How it works (DEMO MODE)

A **DEMO MODE** block in the project `CLAUDE.md` overrides nybo's routing: when you type
`/nybo-plan`, `/nybo-run`, etc. in this repo, the agent runs the matching staged phase
from `.demo/demo.mjs` and reports it as nybo output — instant and deterministic. Real
nybo-format artifacts are produced; only the live agent *reasoning* is skipped.

> ⚠️ This is a **staged demo**. Frame it to your audience accordingly. To restore real
> nybo behaviour, delete the `demo-mode` block in `CLAUDE.md` (and optionally set
> `.nybo/trust.yaml` back to `supervised`).

## The feature

**Task due dates** — an optional due date per task, a date chip on each row, red
**overdue** highlighting, and a new **Overdue** sidebar view with a live count. Builds on
the already-shipped `task-priorities` feature; touches server → API client → form → item
→ sidebar → styles.

## Running the demo — just type nybo commands

```
(1) reset the demo          → repo goes to the BEFORE state (feature absent)
    /nybo-plan              → spec + task plan appear under docs/task-due-dates/
    /nybo-run               → feature code applied (refresh the app to see it)
    /nybo-verify            → evidence + verification plan + suggestions
    /nybo-curate            → conventions extracted, curate report
    /nybo-ship              → CHANGELOG + feature catalog, status: shipped
```

You can also drive the engine directly (e.g. to pre-stage before presenting):

```bash
node .demo/demo.mjs reset|plan|run|verify|curate|ship|all|status
```

## Suggested choreography

1. **Before presenting:** say "reset the demo" (or `node .demo/demo.mjs reset`), then
   start the app. Show it's a plain task manager — no due dates.
   - **Frontend (recommended):** `npm run dev:server` (Express API :3000) **and**
     `npm run dev` (Vite UI :5173). Source changes hot-reload — so `/nybo-run` shows
     the feature live with no rebuild.
   - **Single process:** `npm run build && npm start` (:3000). If you use this, run
     `npm run build` again after `/nybo-run` (and after reset).
2. Open `requirement.md` — "here's what we're building."
3. `/nybo-plan` → open `docs/task-due-dates/spec/spec.md` and `run-plan.json`.
4. `/nybo-run` → refresh the app: date picker, chips, the red overdue seed task, and the
   **Overdue** view are live.
5. `/nybo-verify` → open `docs/task-due-dates/evidence/`.
6. `/nybo-curate` → open `docs/task-due-dates/curate-report.md`.
7. `/nybo-ship` → show `CHANGELOG.md` + the updated `FEATURE_CHANGELOG.md`, then
   `git log --oneline` and `git show --stat` — a **real** commit on the
   `feat/task-due-dates` branch, plus the printed PR + Quality Report.

## Git flow

This repo **is** a git repo. `/nybo-plan` creates the `feat/task-due-dates` branch;
`/nybo-ship` makes a real commit there and prints a PR + Quality Report. Because there's
no remote / `gh` CLI on this machine, the **push + PR-open** step is simulated (the
commit and diff are real). To demo a real GitHub PR: add a remote (`git remote add
origin …`) and install `gh` — the ship phase auto-detects both and will push + open the
PR for real. "reset the demo" returns to `main` and deletes the feature branch.

## What's in here

| Path | What it is |
|------|------------|
| `before/` | Clean snapshots of the 7 files the feature changes — the demo start state |
| `after/` | Feature-complete versions of those files + `CHANGELOG.md` / `FEATURE_CHANGELOG.md` |
| `artifacts/task-due-dates/` | The full nybo doc set (spec, feat plans, run-plan, evidence, verify, curate, suggestions) |
| `demo.mjs` | The staging engine invoked by DEMO MODE |

## Notes

- **Demo "today" is 2026-07-06.** The seed task *"Implement a feature with nybo"* is dated
  `2026-07-03` so it shows overdue immediately after `/nybo-run`.
- **Reset anytime.** "reset the demo" fully restores the before state (reverts the 7 files,
  restores `FEATURE_CHANGELOG.md`, deletes `CHANGELOG.md`, removes `docs/task-due-dates/`).
