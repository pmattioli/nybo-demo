// Nav filters. Each item filters the visible task list; counts update live.
const FILTERS = [
  { id: "all", label: "All Tasks", icon: "☰" },
  { id: "high", label: "High Priority", icon: "▲" },
  { id: "medium", label: "Medium Priority", icon: "◆" },
  { id: "low", label: "Low Priority", icon: "▽" },
  { id: "overdue", label: "Overdue", icon: "⏰" },
  { id: "completed", label: "Completed", icon: "✓" },
];

export default function Sidebar({ active, onSelect, counts }) {
  return (
    <aside className="sidebar">
      <nav>
        <p className="nav-heading">Views</p>
        <ul>
          {FILTERS.map((f) => (
            <li key={f.id}>
              <button
                type="button"
                className={`nav-item ${active === f.id ? "active" : ""}`}
                onClick={() => onSelect(f.id)}
              >
                <span className="nav-icon" aria-hidden="true">
                  {f.icon}
                </span>
                <span className="nav-label">{f.label}</span>
                <span className="nav-count">{counts[f.id] ?? 0}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
