# T2 — Frontend: Form Selector, Priority Badge, Auto-Sort

## Scope

| File | Change type | Description |
|------|-------------|-------------|
| `public/app.js` | Modified | Form selector, badge element, sort logic, PATCH on badge click |

## Changes

### Sort helper
Add a `sortTasks(tasks)` function above `render()`. Returns a new sorted array — does not mutate the input.

```js
const PRIORITY_ORDER = { high: 0, medium: 1, low: 2, null: 3 };

function sortTasks(tasks) {
  return [...tasks].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;  // done tasks last
    const pa = PRIORITY_ORDER[a.priority ?? "null"] ?? 3;
    const pb = PRIORITY_ORDER[b.priority ?? "null"] ?? 3;
    return pa - pb;
  });
}
```

### render() — apply sort and add badge
Replace the `for (const task of tasks)` loop opener:

```js
function render(tasks) {
  list.innerHTML = "";
  for (const task of sortTasks(tasks)) {   // <-- wrap with sortTasks
    // ... existing checkbox and span setup unchanged ...

    const badge = createPriorityBadge(task);
    li.append(checkbox, badge, span, del);  // badge inserted after checkbox
```

### createPriorityBadge(task)
New helper that returns a `<button>` element (so it is keyboard-accessible) acting as the badge:

```js
function createPriorityBadge(task) {
  const btn = document.createElement("button");
  btn.className = "priority-badge";
  if (task.priority) {
    btn.classList.add(`priority-${task.priority}`);
    btn.textContent = task.priority.charAt(0).toUpperCase() + task.priority.slice(1);
  } else {
    btn.classList.add("priority-unset");
    btn.textContent = "";
  }
  btn.addEventListener("click", () => cyclePriority(task));
  return btn;
}
```

### cyclePriority(task)
```js
const CYCLE = { high: "medium", medium: "low", low: null, null: "high" };

async function cyclePriority(task) {
  const next = CYCLE[task.priority ?? "null"];
  await fetch(`/api/tasks/${task.id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ priority: next }),
  });
  load();
}
```

Note: `CYCLE[null]` resolves to `CYCLE["null"]` — the key `"null"` maps to `"high"` so an unset task goes to High on first click. Adjust if different cycle start is preferred.

### Form submit handler — send priority
Read the new `<select>` value before posting:

```js
// In the submit handler, after reading titleInput.value:
const priority = document.getElementById("priority-select").value || null;
// ...
body: JSON.stringify({ title, priority }),
```

### index.html — add priority select to form
This task also requires adding the `<select>` to the form in `public/index.html` (or wherever the HTML lives). Locate the `<form id="new-task">` and insert before the submit button:

```html
<select id="priority-select">
  <option value="">— priority —</option>
  <option value="high">High</option>
  <option value="medium">Medium</option>
  <option value="low">Low</option>
</select>
```

## Design Rationale

Sort is applied inside `render()` so every re-render (load, toggle, delete) automatically maintains order — consistent with the existing pattern where `load()` always calls `render()`. Badge is a `<button>` to remain keyboard-accessible without extra ARIA work.

## Dependencies

- T1 must be complete (server returns `priority` field on GET)
- T3 must be complete (CSS classes must exist to avoid unstyled badge flash)

## Done When

- [ ] Priority `<select>` appears in the create form; default is blank (AC-006, AC-007)
- [ ] Submitting with "High" selected creates a task with `priority: "high"` (AC-006)
- [ ] Each task row shows a priority badge (AC-008)
- [ ] Clicking a "High" badge changes it to "Medium" and list re-sorts (AC-009)
- [ ] Clicking a "Low" badge removes the badge (priority → null) (AC-010)
- [ ] Done tasks still display their priority badge (AC-011)
- [ ] List sorts: active-High → Medium → Low → unset → done (AC-012, AC-013, AC-014)

## Interfaces Produced

None — this task consumes `task.priority` from T1 and CSS classes from T3.

## Standalone Verifiable

Yes — all acceptance criteria are visually verifiable in the browser after T1 and T3 are applied.
