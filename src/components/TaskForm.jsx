import { useState } from "react";
import { generateId } from "../utils/dom";
import { saveTasks } from "../utils/storage";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd({
      id: generateId(),
      title,
      desc,
      status: "todo",
    });

    setTitle("");
    setDesc("");
  };

  return (
     <div className="p-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent"
        />
        <textarea
          placeholder="Task description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className="flex-1 px-3 py-2 border border-gray-300 rounded resize-none h-20 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent"
        />
        <button 
          onClick={handleSubmit}
          className="px-6 py-2 border border-gray-400 rounded hover:bg-gray-100 transition-colors font-medium self-start sm:self-stretch"
        >
          Add Task
        </button>
      </div>
    </div>
  );
}
