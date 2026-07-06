# T3 — Styles: Priority Badge Classes

## Scope

| File | Change type | Description |
|------|-------------|-------------|
| `public/styles.css` | Modified | Add `.priority-badge` base class and per-level modifier classes |

## Changes

Append to `styles.css` — no existing rules are modified:

```css
/* Priority badge — inline pill on each task row */
.priority-badge {
  padding: 0.15rem 0.5rem;
  border-radius: 9999px;
  font-size: 0.72rem;
  font-weight: 600;
  border: none;
  cursor: pointer;
  min-width: 2rem;
  text-align: center;
  background: transparent;
  color: transparent;  /* hidden when unset */
}

.priority-badge.priority-high {
  background: #fee2e2;
  color: #b91c1c;
}

.priority-badge.priority-medium {
  background: #fef9c3;
  color: #92400e;
}

.priority-badge.priority-low {
  background: #dcfce7;
  color: #166534;
}

.priority-badge.priority-unset {
  /* placeholder — click target still exists, just invisible */
  background: transparent;
  color: transparent;
}
```

## Design Rationale

Colours follow a conventional stoplight-adjacent palette (red / amber / green) common in task tools — satisfies BR-007 without introducing new design tokens. The `.priority-unset` rule keeps the click target present so toggling from null to High works without the badge disappearing as a hit target. Pill shape (border-radius 9999px) matches existing `border-radius: 0.5rem` rounding aesthetic.

## Dependencies

None — CSS is independent of T1 and T2.

## Done When

- [ ] `.priority-high` badge is red-tinted (BR-007)
- [ ] `.priority-medium` badge is amber-tinted (BR-007)
- [ ] `.priority-low` badge is green-tinted (BR-007)
- [ ] Unset badge is not visible but occupies space (click target preserved)
- [ ] Existing layout is unaffected (no regressions to `li`, `button`, `input` rules)

## Interfaces Produced

| Name | Kind |
|------|------|
| `.priority-badge` | CSS class |
| `.priority-high` | CSS class |
| `.priority-medium` | CSS class |
| `.priority-low` | CSS class |
| `.priority-unset` | CSS class |

## Standalone Verifiable

Yes — open `index.html` locally and inspect elements; badge colours are visible without a running server.
