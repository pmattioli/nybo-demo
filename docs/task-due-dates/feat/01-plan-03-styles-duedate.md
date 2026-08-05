# T3 — Styles: Due-Date Chip + Overdue

## Scope

| File | Change type | Description |
|------|-------------|-------------|
| `src/styles.css` | Modified | `.due-input`, `.due-date`, `.due-date.overdue`; wrap the form |

## Changes

### Form
Allow the new-task row to wrap now that it holds four controls:

```css
.new-task {
  display: flex;
  flex-wrap: wrap;   /* added */
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}
```

### Date input

```css
.due-input {
  padding: 0.6rem 0.7rem;
  border: 1px solid var(--glass-border);
  border-radius: 0.6rem;
  font-size: 0.9rem;
  background: #fff;
  color: var(--fg);
  cursor: pointer;
  transition: border-color 0.15s, box-shadow 0.15s;
}
.due-input:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-glow);
}
```

### Due-date chip

```css
.due-date {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.18rem 0.5rem;
  border-radius: 9999px;
  font-size: 0.72rem;
  font-weight: 600;
  white-space: nowrap;
  background: rgba(30, 34, 51, 0.05);
  color: var(--muted);
  border: 1px solid var(--glass-border);
}
.due-date::before { content: "◷"; font-size: 0.8rem; }
.due-date.overdue {
  background: #fee2e2;
  color: #b91c1c;
  border-color: rgba(185, 28, 28, 0.25);
}
```

## Design Rationale

Reuses the existing design tokens (`--glass-border`, `--muted`, `--accent-glow`) and the
red palette already used by `.priority-high` / `.del:hover`, so overdue reads as
"danger" consistently. The chip mirrors `.priority-badge` proportions for visual rhythm.

## Dependencies

None — independent of T1.

## Done When

- [ ] `.due-date` renders a muted pill with a clock glyph [MANUAL]
- [ ] `.due-date.overdue` renders red [MANUAL]
- [ ] Form wraps cleanly at the 32rem card width [MANUAL]
- [ ] No regressions to existing `.list li`, `.priority-badge`, `.new-task` layout [MANUAL]

## Interfaces Produced

| Name | Signature | Kind |
|------|-----------|------|
| .due-input | CSS class | type |
| .due-date | CSS class | type |
| .due-date.overdue | CSS class | type |
