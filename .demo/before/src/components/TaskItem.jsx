// Click the badge to cycle priority: none → high → medium → low → none.
const CYCLE = { high: "medium", medium: "low", low: null, null: "high" };

export default function TaskItem({ task, onToggle, onCyclePriority, onDelete }) {
  const priorityClass = task.priority
    ? `priority-${task.priority}`
    : "priority-unset";
  const label = task.priority
    ? task.priority.charAt(0).toUpperCase() + task.priority.slice(1)
    : "";

  return (
    <li className={task.done ? "done" : ""}>
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task)}
      />
      <button
        type="button"
        className={`priority-badge ${priorityClass}`}
        title="Cycle priority"
        onClick={() => onCyclePriority(task, CYCLE[task.priority ?? "null"])}
      >
        {label}
      </button>
      <span>{task.title}</span>
      <button
        type="button"
        className="del"
        aria-label="Delete task"
        onClick={() => onDelete(task.id)}
      >
        ✕
      </button>
    </li>
  );
}
