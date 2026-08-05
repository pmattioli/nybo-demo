// Thin wrappers over the Express task API. Response shape: { id, title, done, priority, dueDate }.

const JSON_HEADERS = { "Content-Type": "application/json" };

export async function listTasks() {
  const res = await fetch("/api/tasks");
  return res.json();
}

export async function createTask(title, priority, dueDate) {
  const res = await fetch("/api/tasks", {
    method: "POST",
    headers: JSON_HEADERS,
    body: JSON.stringify({ title, priority, dueDate }),
  });
  return res.json();
}

export async function updateTask(id, patch) {
  const res = await fetch(`/api/tasks/${id}`, {
    method: "PATCH",
    headers: JSON_HEADERS,
    body: JSON.stringify(patch),
  });
  return res.json();
}

export async function deleteTask(id) {
  await fetch(`/api/tasks/${id}`, { method: "DELETE" });
}
