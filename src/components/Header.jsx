import { useNavigate } from "react-router-dom";
import { clearAuth } from "../utils/storage";

function Header({ onAddTask }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    clearAuth();
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">📋</div>
        <h1>Task Manager</h1>
        <p>Project Dashboard</p>
      </div>

      <div className="sidebar-actions">
        <button className="add-btn" onClick={onAddTask}>
          + Add Task
        </button>
        <button className="logout-btn" onClick={handleLogout}>
          Log out
        </button>
      </div>
    </aside>
  );
}

export default Header;