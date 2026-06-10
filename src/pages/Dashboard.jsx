import { useEffect, useState } from "react";
import Header from "../components/Header";
import TaskCard from "../components/TaskCard";
import AddTaskModal from "../components/AddTaskModal";
import { initialTasks } from "../data/tasks";
import { getTasksFromStorage, saveTasksToStorage } from "../utils/storage";

function Dashboard() {
  const [tasks, setTasks] = useState(() => getTasksFromStorage(initialTasks));
  const [priority, setPriority] = useState("all");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    saveTasksToStorage(tasks);
  }, [tasks]);

  const filteredTasks = tasks.filter((task) => {
    const searchText = `${task.title} ${task.description}`.toLowerCase();
    const matchesSearch = searchText.includes(search.toLowerCase());
    const matchesPriority = priority === "all" || task.priority === priority;

    return matchesSearch && matchesPriority;
  });

  const getTasksByStatus = (status) => {
    return filteredTasks.filter((task) => task.status === status);
  };

  const handleStatusChange = (id, newStatus) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, status: newStatus } : task
    );

    setTasks(updatedTasks);
  };

  const handleDelete = (id) => {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
  };

  const handleAddTask = (newTask) => {
    setTasks([newTask, ...tasks]);
  };

  const columns = [
    { title: "To Do", key: "todo", color: "blue" },
    { title: "In Progress", key: "inprogress", color: "orange" },
    { title: "Done", key: "done", color: "green" },
  ];

  return (
    <div className="app-layout">
      <Header onAddTask={() => setShowModal(true)} />

      <main className="dashboard">
        <div className="top-filters">
          <input
            className="search-input"
            placeholder="Search by title or description"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="filter-box">
            <label>Filter by priority</label>

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="all">All priorities</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>

        <section className="board">
          {columns.map((column) => {
            const columnTasks = getTasksByStatus(column.key);

            return (
              <div className="task-column" key={column.key}>
                <div className={`column-head ${column.color}`}>
                  <h2>
                    <span></span>
                    {column.title.toUpperCase()}
                  </h2>

                  <div className={`task-count ${column.color}`}>
                    {columnTasks.length}
                  </div>
                </div>

                <div className={`column-line ${column.color}`}></div>

                {columnTasks.length === 0 ? (
                  <p className="empty">No tasks here</p>
                ) : (
                  columnTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onStatusChange={handleStatusChange}
                      onDelete={handleDelete}
                    />
                  ))
                )}
              </div>
            );
          })}
        </section>
      </main>

      {showModal && (
        <AddTaskModal
          onClose={() => setShowModal(false)}
          onAdd={handleAddTask}
        />
      )}
    </div>
  );
}

export default Dashboard;