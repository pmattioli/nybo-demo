import express from "express";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(join(__dirname, "public")));

// In-memory store — no database, deliberately simple.
let nextId = 3;
let tasks = [
  { id: 1, title: "Try the demo app", done: true, priority: null, dueDate: null },
  { id: 2, title: "Implement a feature with nybo", done: false, priority: "high", dueDate: "2026-07-03" },
];

const VALID_PRIORITIES = new Set(["high", "medium", "low", null]);

function isValidPriority(v) {
  return VALID_PRIORITIES.has(v === undefined ? null : v);
}

// Due date is an ISO calendar date (YYYY-MM-DD) or null. No time component —
// tasks are due "on a day", matching the client's <input type="date">.
const DUE_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function isValidDueDate(v) {
  if (v === undefined || v === null) return true;
  return typeof v === "string" && DUE_DATE_RE.test(v) && !Number.isNaN(Date.parse(v));
}

app.get("/api/tasks", (_req, res) => {
  res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const title = (req.body?.title || "").trim();
  if (!title) return res.status(400).json({ error: "title is required" });
  const priority = req.body?.priority ?? null;
  if (!isValidPriority(priority)) {
    return res.status(400).json({ error: "priority must be high, medium, low, or null" });
  }
  const dueDate = req.body?.dueDate ?? null;
  if (!isValidDueDate(dueDate)) {
    return res.status(400).json({ error: "dueDate must be an ISO date (YYYY-MM-DD) or null" });
  }
  const task = { id: nextId++, title, done: false, priority, dueDate };
  tasks.push(task);
  res.status(201).json(task);
});

app.patch("/api/tasks/:id", (req, res) => {
  const task = tasks.find((t) => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ error: "not found" });
  if (typeof req.body?.done === "boolean") task.done = req.body.done;
  if (typeof req.body?.title === "string") task.title = req.body.title.trim();
  if ("priority" in req.body) {
    if (!isValidPriority(req.body.priority)) {
      return res.status(400).json({ error: "priority must be high, medium, low, or null" });
    }
    task.priority = req.body.priority;
  }
  if ("dueDate" in req.body) {
    if (!isValidDueDate(req.body.dueDate)) {
      return res.status(400).json({ error: "dueDate must be an ISO date (YYYY-MM-DD) or null" });
    }
    task.dueDate = req.body.dueDate ?? null;
  }
  res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  tasks = tasks.filter((t) => t.id !== Number(req.params.id));
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`nybo-demo running at http://localhost:${PORT}`);
});
