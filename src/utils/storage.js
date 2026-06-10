export const getTasksFromStorage = (fallbackTasks) => {
  const savedTasks = localStorage.getItem("tasks");
  return savedTasks ? JSON.parse(savedTasks) : fallbackTasks;
};

export const saveTasksToStorage = (tasks) => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

export const getToken = () => {
  return localStorage.getItem("authToken");
};

export const clearAuth = () => {
  localStorage.removeItem("authToken");
  localStorage.removeItem("user");
};