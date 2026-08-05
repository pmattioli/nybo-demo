import { useEffect, useMemo, useState } from "react";
import { listTasks, createTask, updateTask, deleteTask } from "./api.js";
import Header from "./components/Header.jsx";
import Sidebar from "./components/Sidebar.jsx";
import NewTaskForm from "./components/NewTaskForm.jsx";
import TaskItem from "./components/TaskItem.jsx";

const PRIORITY_ORDER = { high: 0, medium: 1, low: 2, null: 3 };

// Today's calendar date as YYYY-MM-DD, for comparing against task.dueDate.
export function today() {
  return new Date().toISOString().slice(0, 10);
}

// A task is overdue when it has a due date in the past and isn't done yet.
export function isOverdue(task) {
  if (!task.dueDate || task.done) return false;
  return task.dueDate < today();
}

// Done tasks sink to the bottom; within a group, sort by priority.
function sortTasks(tasks) {
  return [...tasks].sort((a, b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    const pa = PRIORITY_ORDER[a.priority ?? "null"] ?? 3;
    const pb = PRIORITY_ORDER[b.priority ?? "null"] ?? 3;
    return pa - pb;
  });
}

const FILTER_TITLES = {
  all: "All Tasks",
  high: "High Priority",
  medium: "Medium Priority",
  low: "Low Priority",
  overdue: "Overdue",
  completed: "Completed",
};

function matchesFilter(task, filter) {
  if (filter === "all") return true;
  if (filter === "completed") return task.done;
  if (filter === "overdue") return isOverdue(task);
  return task.priority === filter;
}

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  async function refresh() {
    setTasks(await listTasks());
  }

  useEffect(() => {
    refresh();
  }, []);

  async function handleAdd(title, priority, dueDate) {
    await createTask(title, priority, dueDate);
    refresh();
  }

  async function handleToggle(task) {
    await updateTask(task.id, { done: !task.done });
    refresh();
  }

  async function handleCyclePriority(task, next) {
    await updateTask(task.id, { priority: next });
    refresh();
  }

  async function handleDelete(id) {
    await deleteTask(id);
    refresh();
  }

  // Live counts for the sidebar nav badges.
  const counts = useMemo(
    () => ({
      all: tasks.length,
      high: tasks.filter((t) => t.priority === "high").length,
      medium: tasks.filter((t) => t.priority === "medium").length,
      low: tasks.filter((t) => t.priority === "low").length,
      overdue: tasks.filter(isOverdue).length,
      completed: tasks.filter((t) => t.done).length,
    }),
    [tasks],
  );

  const visible = sortTasks(tasks.filter((t) => matchesFilter(t, filter)));

  return (
    <div className="shell">
      <Header />
      <Sidebar active={filter} onSelect={setFilter} counts={counts} />
      <main className="content">
        <div className="glow" aria-hidden="true" />
        <div className="card">
          <h1>{FILTER_TITLES[filter]}</h1>
          <NewTaskForm onAdd={handleAdd} />
          {visible.length === 0 ? (
            <p className="empty">No tasks here yet.</p>
          ) : (
            <ul className="list">
              {visible.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={handleToggle}
                  onCyclePriority={handleCyclePriority}
                  onDelete={handleDelete}
                />
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
}
