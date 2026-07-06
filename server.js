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
  { id: 1, title: "Try the demo app", done: true, priority: null },
  { id: 2, title: "Implement a feature with nybo", done: false, priority: null },
];

const VALID_PRIORITIES = new Set(["high", "medium", "low", null]);

function isValidPriority(v) {
  return VALID_PRIORITIES.has(v === undefined ? null : v);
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
  const task = { id: nextId++, title, done: false, priority };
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
  res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  tasks = tasks.filter((t) => t.id !== Number(req.params.id));
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`nybo-demo running at http://localhost:${PORT}`);
});
