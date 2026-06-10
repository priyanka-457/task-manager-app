import { Link } from "react-router-dom";

function TaskCard({ task, onStatusChange, onDelete }) {
  const shortText =
    task.description.length > 120
      ? task.description.slice(0, 120) + "..."
      : task.description;

  const statusLabel = {
    todo: "To Do",
    inprogress: "In Progress",
    done: "Done",
  };

  return (
    <div className={`task-card border-${task.priority}`}>
      <div className="card-top">
        <span className={`priority ${task.priority}`}>
          {task.priority.toUpperCase()}
        </span>

        {task.status === "done" && <span className="completed">COMPLETED</span>}
      </div>

      <Link to={`/task/${task.id}`} className="task-title">
        {task.title}
      </Link>

      <p className="task-desc">{shortText}</p>

      <p className="deadline">
        Deadline: <span>{new Date(task.deadline).toLocaleDateString()}</span>
      </p>

      <div className="card-actions">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
        >
          <option value="todo">To Do</option>
          <option value="inprogress">In Progress</option>
          <option value="done">Done</option>
        </select>

        <button onClick={() => onDelete(task.id)}>Delete</button>
      </div>
    </div>
  );
}

export default TaskCard;