import { useState } from "react";
import { createTask } from "../api/api.task.ts";
import { taskSchema } from "../schemas/task.schema";

export default function TaskForm({ refresh }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "low",
    status: "todo"
  });

  const [error, setError] = useState("");

  const submit = async () => {
    const result = taskSchema.safeParse(form);

    if (!result.success) {
      setError("Title is required");
      return;
    }

    await createTask(form);
    setForm({ title: "", description: "", priority: "low", status: "todo" });
    setError("");
    refresh();
  };

  return (
    <div>
      <input placeholder="Title"
        value={form.title}
        onChange={e => setForm({ ...form, title: e.target.value })} />

      <input placeholder="Description"
        value={form.description}
        onChange={e => setForm({ ...form, description: e.target.value })} />

      <select
        value={form.priority}
        onChange={e => setForm({ ...form, priority: e.target.value })}
      >
        <option>low</option>
        <option>medium</option>
        <option>high</option>
      </select>

      <button onClick={submit}>Add Task</button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}