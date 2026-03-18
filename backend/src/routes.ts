import express from "express";
import { tasks } from "./store";
import { validateTask, requireDeleteHeader } from "./middleware";

const router = express.Router();

router.get("/", (req, res) => {
  const { search } = req.query;

  let filteredTasks = tasks;

  if (search && typeof search === "string") {
    const query = search.toLowerCase();

    filteredTasks = tasks.filter(task =>
      task.title.toLowerCase().includes(query)
    );
  }

  res.json({
    success: true,
    data: filteredTasks
  });
});

router.post("/", validateTask, (req, res) => {
  const task = { id: crypto.randomUUID(), ...req.body };
  tasks.push(task);
  res.status(201).json({ success: true, data: task });
});

router.delete("/:id", requireDeleteHeader, (req, res) => {
  const index = tasks.findIndex(t => t.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  tasks.splice(index, 1);
  res.json({ success: true });
});

export default router;