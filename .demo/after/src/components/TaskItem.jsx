import { isOverdue } from "../App.jsx";

// Click the badge to cycle priority: none → high → medium → low → none.
const CYCLE = { high: "medium", medium: "low", low: null, null: "high" };

// Short, locale-aware label for a due date (e.g. "Jul 3"). Parsed at local
// midnight so the day never shifts across timezones.
function formatDue(dueDate) {
  return new Date(dueDate + "T00:00:00").toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}

export default function TaskItem({ task, onToggle, onCyclePriority, onDelete }) {
  const priorityClass = task.priority
    ? `priority-${task.priority}`
    : "priority-unset";
  const label = task.priority
    ? task.priority.charAt(0).toUpperCase() + task.priority.slice(1)
    : "";
  const overdue = isOverdue(task);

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
      {task.dueDate && (
        <span
          className={`due-date ${overdue ? "overdue" : ""}`}
          title={overdue ? `Overdue — was due ${task.dueDate}` : `Due ${task.dueDate}`}
        >
          {formatDue(task.dueDate)}
        </span>
      )}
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
