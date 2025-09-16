import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import Board from "./components/Board";
import { loadTasks, saveTasks } from "./utils/storage";

export default function App() {
  const [tasks, setTasks] = useState(() => loadTasks());

  useEffect(() => {
    setTasks(loadTasks());
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const updateTaskStatus = (taskId, newStatus) => {
    setTasks(
      tasks.map((t) =>
        t.id === taskId ? { ...t, status: newStatus } : t
      )
    );
  };

  return (
    <div className="min-h-screen p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">Dynamic Kanban Board</h1>
        <p className="text-gray-600 text-sm">Create tasks and drag them between columns</p>
      </div>

      {/* Task Form */}
      <TaskForm onAdd={addTask} />

      {/* Kanban Board */}
      <Board tasks={tasks} onDropTask={updateTaskStatus} />

      {/* Task Counter */}
      <div className="mt-6 text-center text-sm text-gray-500">
        Total Tasks: {tasks.length} | 
        To Do: {tasks.filter(t => t.status === 'todo').length} | 
        In Progress: {tasks.filter(t => t.status === 'inprogress').length} | 
        Done: {tasks.filter(t => t.status === 'done').length}
      </div>
    </div>
  );
}
