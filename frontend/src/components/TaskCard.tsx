export default function TaskCard({ task, onDelete }) {
  return (
    <div style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p>{task.priority} | {task.status}</p>

      <button onClick={() => onDelete(task.id)}>Delete</button>
    </div>
  );
}