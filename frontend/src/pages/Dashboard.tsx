import { useEffect, useState } from "react";
import { getTasks, deleteTask } from "../api/api.task.ts";
import { useTaskContext } from "../context/TaskContext";
import TaskList from "../components/TaskList";
import TaskForm from "../components/TaskForm";
import SearchBar from "../components/SearchBar";
import { useDebounce } from "../hooks/useDebounce";

export default function Dashboard() {
  const { tasks, dispatch } = useTaskContext();
  const [search, setSearch] = useState("");
  const debounced = useDebounce(search);

  const fetchTasks = async (query = "") => {
    const res = await getTasks(query);
    dispatch({ type: "SET_TASKS", payload: res.data.data });
  };

  useEffect(() => {
    fetchTasks(debounced);
  }, [debounced]);

  const handleDelete = async (id: string) => {
    await deleteTask(id);
    fetchTasks(search);
  };

  return (
    <div>
      <h1>Task Manager</h1>

      <SearchBar onSearch={setSearch} />
      <TaskForm refresh={() => fetchTasks(search)} />

      <TaskList tasks={tasks} onDelete={handleDelete} />
    </div>
  );
}