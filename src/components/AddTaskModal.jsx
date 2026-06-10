import { useState } from "react";

function AddTaskModal({ onClose, onAdd }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "medium",
    status: "todo",
    deadline: "",
  });

  const [error, setError] = useState("");

  const updateField = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.title.trim()) {
      setError("Task title is required");
      return;
    }

    if (form.title.length > 50) {
      setError("Title should be less than 50 characters");
      return;
    }

    if (form.description.length > 200) {
      setError("Description should be less than 200 characters");
      return;
    }

    if (!form.deadline) {
      setError("Deadline is required");
      return;
    }

    const selectedDate = new Date(form.deadline);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate <= today) {
      setError("Deadline must be a future date");
      return;
    }

    onAdd({
      id: Date.now(),
      ...form,
      createdAt: new Date().toISOString().split("T")[0],
    });

    onClose();
  };

  return (
    <div className="modal-bg">
      <form className="modal" onSubmit={handleSubmit}>
        <div className="modal-head">
          <h2>Add New Task</h2>
          <button type="button" onClick={onClose}>
            ×
          </button>
        </div>

        <label>Task Title</label>
        <input
          value={form.title}
          onChange={(e) => updateField("title", e.target.value)}
          placeholder="UI/UX Course Complete"
        />

        <label>Description</label>
        <textarea
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder="Have to complete the course"
        />

        <div className="modal-row">
          <div>
            <label>Priority</label>
            <select
              value={form.priority}
              onChange={(e) => updateField("priority", e.target.value)}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div>
            <label>Status</label>
            <select
              value={form.status}
              onChange={(e) => updateField("status", e.target.value)}
            >
              <option value="todo">To Do</option>
              <option value="inprogress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>
        </div>

        <label>Deadline</label>
        <input
          type="date"
          value={form.deadline}
          onChange={(e) => updateField("deadline", e.target.value)}
        />

        {error && <p className="error">{error}</p>}

        <div className="modal-actions">
          <button type="button" className="cancel-btn" onClick={onClose}>
            Cancel
          </button>

          <button className="create-btn" type="submit">
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddTaskModal;