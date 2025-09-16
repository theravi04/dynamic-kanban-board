// LocalStorage wrapper for tasks
export const loadTasks = () => {
  try {
    const data = localStorage.getItem("kanban-tasks");
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Error loading tasks:", e);
    return [];
  }
};

export const saveTasks = (tasks) => {
  try {
    localStorage.setItem("kanban-tasks", JSON.stringify(tasks));
  } catch (e) {
    console.error("Error saving tasks:", e);
  }
};
