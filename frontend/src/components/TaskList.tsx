import TaskCard from "./TaskCard";

export default function TaskList({ tasks, onDelete }) {
  return (
    <div>
      {tasks.map(task => (
        <TaskCard key={task.id} task={task} onDelete={onDelete} />
      ))}
    </div>
  );
}