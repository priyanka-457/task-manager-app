import { Link, useParams } from "react-router-dom";
import { initialTasks } from "../data/tasks";
import { getTasksFromStorage } from "../utils/storage";

function TaskDetails() {
  const { id } = useParams();
  const tasks = getTasksFromStorage(initialTasks);

  const task = tasks.find((item) => String(item.id) === id);

  if (!task) {
    return (
      <main className="details-page">
        <div className="details-card">
          <h2>Task not found</h2>
          <p>The task you are looking for is not available.</p>

          <Link to="/dashboard" className="back-link">
            Back to Dashboard
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="details-page">
      <div className="details-card">
        <Link to="/dashboard" className="back-link">
          ← Back to Dashboard
        </Link>

        <div className="details-header">
          <span className={`priority ${task.priority}`}>
            {task.priority.toUpperCase()}
          </span>

          <h1>{task.title}</h1>
        </div>

        <p className="details-desc">{task.description}</p>

        <div className="details-grid">
          <div>
            <span>Status</span>
            <strong>{task.status}</strong>
          </div>

          <div>
            <span>Deadline</span>
            <strong>
              {new Date(task.deadline).toLocaleDateString()}
            </strong>
          </div>

          <div>
            <span>Created At</span>
            <strong>{task.createdAt || "Not available"}</strong>
          </div>
        </div>
      </div>
    </main>
  );
}

export default TaskDetails;