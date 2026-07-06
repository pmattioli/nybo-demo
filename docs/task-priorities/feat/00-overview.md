# Task Priorities — Feature Plan Overview

**Spec:** [spec.md](../spec/spec.md) | **Requirement:** [requirement.md](../spec/requirement.md)

## Problem

All tasks look the same. Users cannot distinguish critical from nice-to-have work, and the list has no automatic ordering to help focus.

## Solution

- Add `priority` field to the Task model on the server (T1)
- Extend the create form with a priority selector (T2)
- Add a colour-coded inline priority badge with click-to-cycle on each task row (T2)
- Apply client-side auto-sort in `render()`: active-High → Medium → Low → unset → done (T2)
- Add priority badge CSS classes (T3)

## Task Index

| # | Task | Files touched | Depends on |
|---|------|---------------|------------|
| T1 | Server: priority field + validation | `server.js` | — |
| T2 | Frontend: form selector, badge, sort | `public/app.js` | T1 |
| T3 | Styles: priority badge classes | `public/styles.css` | — |

## Dependency Graph

```mermaid
flowchart LR
    T1["T1: Server\n(server.js)"] --> T2["T2: Frontend\n(public/app.js)"]
    T3["T3: Styles\n(public/styles.css)"] --> T2
```

T1 and T3 are independent and can be implemented in parallel. T2 depends on both.
